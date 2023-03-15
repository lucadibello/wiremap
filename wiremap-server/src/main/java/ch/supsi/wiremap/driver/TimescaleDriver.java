package ch.supsi.wiremap.driver;

import org.springframework.beans.factory.annotation.Value;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;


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

    private String url;

    private String user;

    private String password;

    public TimescaleDriver () {
    }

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

    public String getPassword() {
        return password;
    }

    public String getDriverName() {
        return DRIVER_NAME;
    }
}
