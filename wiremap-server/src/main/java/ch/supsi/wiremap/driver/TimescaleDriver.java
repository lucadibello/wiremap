package ch.supsi.wiremap.driver;

import ch.supsi.wiremap.driver.core.HyperIndex;
import ch.supsi.wiremap.driver.core.QueryFormatterInterface;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;


// Example SQL script: https://github.com/timescale/examples/blob/fcddc8d152918c11c47fb012a300a351e133c91e/hello-timescale/nyc_data_setup.sql

/**
 * TimescaleDB driver that offers a few methods to interact with the database:
 * - connect to the database
 * - create database
 * - create a hypertable
 * - insert data into the hypertable
 * - query data from the hypertable
 * - drop hypertable
 * - drop database
 * - disconnect from the database
 */
public class TimescaleDriver {
    private static final String DRIVER_NAME = "TimescaleDB JDBC Driver";

    private static Connection connection = null;

    private final String url;

    private final String user;

    private final String password;


    public TimescaleDriver(String url, String user, String password) {
        this.url = url;
        this.user = user;
        this.password = password;
    }

    public static String buildURL(String host, String port, String database) {
        return "jdbc:postgresql://" + host + ":" + port + "/" + database;
    }

    public Connection connect() throws SQLException {
        // Reconnect if: connection is null, connection is closed or connection is not valid
        if (connection == null || connection.isClosed() || !connection.isValid(0)) {
            // establish connection with timescaleDB
            connection = DriverManager.getConnection(url, user, password);
        }

        return connection;
    }

    public void disconnect() throws SQLException {
        if (connection != null) {
            connection.close();
        }
    }

    /**
     * Method that is used to check if a table exists in the database.
     * @param tableName name of the table
     * @return true if the table exists, false otherwise
     */
    public boolean doesTableExist(String tableName) throws SQLException {
        // Get connection or establish a new one if it is not valid
        Connection c = connect();
        // Check if the table exists and return the result
        return c.getMetaData().getTables(null, null, tableName, null).next();
    }

    /**
     * Method that is used to create a table in the Timescale database.
     * @param tableName name of the table
     * @param sql SQL query to create the table
     */
    public void createTable(String tableName, final String sql) throws SQLException {
        // Get connection or establish a new one if it is not valid
        try (
            Connection c = connect();
            Statement stmt = c.createStatement()
        ) {
            // Create the table if it does not exist
            if (!doesTableExist(tableName)) {
                // Prepare statement
                stmt.execute(sql);
            } else {
                throw new SQLException("Table '" + tableName + "' already exists");
            }
        }
    }

    /**
     * Method that is used to create a hypertable in the Timescale database.
     * @param tableName name of the table
     */
    public void createHypertable(String tableName, String timestampColumnName, String timeChunkInterval, HyperIndex[] indices) throws SQLException {
        // Get connection or establish a new one if it is not valid
        try (
            Connection c = connect();
            Statement stmt = c.createStatement()
        ) {
            // Ensure that the table exists
            if (doesTableExist(tableName)) {
                // Now, create a hypertable using specified information
                final String sql = String.format(
                        "SELECT create_hypertable('%s', '%s', chunk_time_interval => INTERVAL '%s', if_not_exists => TRUE, migrate_data => FALSE, create_default_indexes => FALSE)",
                        tableName, timestampColumnName, timeChunkInterval
                );
                // Execute SQL
                stmt.execute(sql);

                // Create custom indices if specified
                for (HyperIndex index : indices) {
                    // Ensure that index table name is the same as the hypertable name to avoid possible errors
                    if (!index.tableName().equals(tableName)) {
                        throw new SQLException("Index table name must be the same as the hypertable name. Have you passed the correct indices?");
                    }
                    // Execute SQL for each index
                    stmt.execute(index.toPostgresSQL());
                }
            } else {
                throw new SQLException("Table '" + tableName + "' does not exist");
            }
        }
    }


    // Generic "insert" method that can be used to insert data into any table (hypertable or not)
    public <T> void insert(String table, T newRecord, QueryFormatterInterface<T> converter) throws SQLException {
        try (
            Connection c = connect();
            Statement stmt = c.createStatement();
        ) {
            // Ensure that the table exists
            if (!doesTableExist(table)) {
                throw new SQLException("Table '" + table + "' does not exist");
            }

            // Execute SQL statement
            final String query = converter.operation(newRecord);
            stmt.execute(query);
        }
    }


    public boolean isClosed() {
        try {
            return connection == null || connection.isClosed();
        } catch (SQLException e) {
            e.printStackTrace();
            return true;
        }
    }

    public String getUrl() {
        return url;
    }

    public String getUser() {
        return user;
    }

    public String getDriverName() {
        return DRIVER_NAME;
    }
}
