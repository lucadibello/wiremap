package ch.supsi.wiremap.service;

import ch.supsi.wiremap.driver.TimescaleDriver;
import org.springframework.beans.factory.annotation.Autowired;

import java.sql.Connection;

public class TimescaleService {

    @Autowired
    private TimescaleDriver driver;

    public TimescaleService() {
    }

    public TimescaleService(TimescaleDriver driver) {
        this.driver = driver;
    }

    /**
     * Create a hypertable to store packets if it does not exist.
     */
    public void createPacketHypertable() {
        System.out.println("=== TIMESCALE DRIVER INFORMATION ===");
        System.out.println(" - Driver name: " + driver.getDriverName());
        System.out.println(" - URL: " + driver.getUrl());
        System.out.println(" - Username: " + driver.getUser());
        System.out.println(" - Password: " + driver.getPassword());
        System.out.println("====================================");

        // Try with resources to connect to TimescaleDB using driver
        try (Connection ignored = driver.connect()) {
            System.out.println("Connected to TimescaleDB");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
