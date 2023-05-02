package mongo

import (
	"context"
	"fmt"
	"mime/multipart"

	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"github.com/lucadibello/Wiremap/decoder/internal/pcap/mapper"

	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

// MongoDriver is the driver for MongoDB
type MongoDriver struct {
	host     string
	port     int
	Database string
	User     string
	password string
	Client   *mongo.Client
	Config   *config.Config
	Ctx      context.Context
}

type ChallengeToken struct {
	Token string `bson:"token"`
	Email string `bson:"email"`
}

type QueuedFile struct {
	ID           string `bson:"_id"`
	FileName     string `bson:"filename"`
	OriginalName string `bson:"originalname"`
	FileSize     int64  `bson:"filesize"`
	ContentType  string `bson:"contenttype"`
}

type ScanNetworkMap struct {
	ID         primitive.ObjectID `bson:"_id"`
	NetworkMap mapper.NetworkMap  `bson:"networkmap"`
}

func NewDriver(config *config.Config) (*MongoDriver, error) {
	// Create new driver
	driver := &MongoDriver{
		host:     config.Mongo.Host,
		port:     config.Mongo.Port,
		Database: config.Mongo.Database,
		User:     config.Mongo.User,
		password: config.Mongo.Password,
		Config:   config,
		Ctx:      context.Background(),
	}

	// Build connection string
	connectionString := "mongodb://" + driver.User + ":" + driver.password + "@" + driver.host + ":" + fmt.Sprint(driver.port)

	// Connect to MongoDB
	client, err := mongo.Connect(context.Background(), options.Client().ApplyURI(connectionString))

	// Check if there was an error
	if err != nil {
		// Return the error
		return nil, err
	}

	// Ensure the a connection has been established
	err = client.Ping(context.Background(), nil)

	// Check if there was an error
	if err != nil {
		// Return the error
		return nil, err
	}

	// Set client
	driver.Client = client

	// Return driver
	return driver, nil
}

// SaveChallengeToken saves a challenge token in the database
func (driver *MongoDriver) SaveChallengeToken(token string, userEmail string) error {
	// Insert the token into the database
	_, err := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.Challenges).
		InsertOne(context.Background(), map[string]string{
			"token": token,
			"email": userEmail,
		})

	// Check if there was an error
	if err != nil {
		return err
	}

	return nil
}

// VerifyChallengeToken verifies a challenge token in the database
func (driver *MongoDriver) VerifyChallengeToken(token string, userEmail string) (bool, error) {
	// Look for the token in the database
	result := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.Challenges).
		FindOne(context.Background(), map[string]string{
			"token": token,
			"email": userEmail,
		})

	// Check if the token was found
	if result.Err() == mongo.ErrNoDocuments {
		return false, nil
	} else if result.Err() != nil {
		return false, result.Err()
	}

	// Delete the token from the database
	_, err := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.Challenges).
		DeleteOne(context.Background(), map[string]string{"token": token})

	// Check if there was an error
	if err != nil {
		return false, err
	}

	// Return true
	return true, nil
}

func (driver *MongoDriver) RegisterUploadedFile(filename string, metadata *multipart.FileHeader) (*mongo.InsertOneResult, error) {
	// Insert the token into the database
	result, err := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.Queue).
		InsertOne(context.Background(), map[string]interface{}{
			"filename":     filename,
			"originalname": metadata.Filename,
			"filesize":     metadata.Size,
			"contenttype":  metadata.Header.Get("Content-Type"),
		})

	// Check if there was an error
	if err != nil {
		return nil, err
	}

	// Return the object ID
	return result, nil
}

func (driver *MongoDriver) GetQueuedFile(fileID string) (*QueuedFile, error) {
	// Get object ID from string
	objectID, err := primitive.ObjectIDFromHex(fileID)
	if err != nil {
		return nil, err
	}

	// Look for the token in the database
	result := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.Queue).
		FindOne(context.Background(), map[string]interface{}{"_id": objectID})

	// Check if the token was found
	if result.Err() == mongo.ErrNoDocuments {
		return nil, nil
	} else if result.Err() != nil {
		return nil, result.Err()
	}

	// Create a new QueuedFile
	file := &QueuedFile{}

	// Decode the result
	err = result.Decode(file)
	if err != nil {
		return nil, err
	}

	// Return the file
	return file, nil
}

func (driver *MongoDriver) DeleteQueuedFile(fileID string) error {
	// Parse the file ID
	objectID, err := primitive.ObjectIDFromHex(fileID)
	if err != nil {
		return err
	}

	// Delete the file from the database
	result, err := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.Queue).
		DeleteOne(context.Background(), map[string]interface{}{"_id": objectID})

	// Check if there was an error
	if err != nil {
		return err
	}

	// Ensure that the file was deleted
	if result.DeletedCount == 0 {
		return fmt.Errorf("file not found")
	}

	// Return nil
	return nil
}

func (driver *MongoDriver) SaveNetworkGraph(scanId int64, networkMap *mapper.NetworkMap) (*mongo.InsertOneResult, error) {
	// Insert the token into the database
	result, err := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.NetworkMaps).
		InsertOne(context.Background(), map[string]interface{}{
			"scanId":     scanId,
			"networkMap": networkMap,
		})

	// Check if there was an error
	if err != nil {
		return nil, err
	}

	// Return the object ID
	return result, nil
}

func (driver *MongoDriver) GetNetworkGraph(scanId int64) (*ScanNetworkMap, error) {
	// Look for the token in the database
	result := driver.Client.
		Database(driver.Database).
		Collection(driver.Config.Mongo.Collections.NetworkMaps).
		FindOne(context.Background(), map[string]interface{}{"scanId": scanId})

	// Check if the token was found
	if result.Err() == mongo.ErrNoDocuments {
		return nil, nil
	} else if result.Err() != nil {
		return nil, result.Err()
	}

	// Create a new QueuedFile
	file := &ScanNetworkMap{}

	// Decode the result
	err := result.Decode(file)
	if err != nil {
		return nil, err
	}

	// Return the file
	return file, nil
}
