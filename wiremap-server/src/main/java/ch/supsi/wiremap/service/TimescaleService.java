package ch.supsi.wiremap.service;

import ch.supsi.wiremap.config.Tables;
import ch.supsi.wiremap.driver.TimescaleDriver;
import ch.supsi.wiremap.driver.core.HyperIndex;
import org.springframework.beans.factory.annotation.Autowired;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.List;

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

            // If table does not exist, create it
            if (!driver.doesTableExist("packets")) {
                System.out.println("Creating hypertable 'packets'...");
                // driver.createHypertable("packets", "time", "device_id");
                driver.createTable("packets", Tables.PACKETS_TABLE_SQL);
                // Now, convert the table into a hypertable to enable time-series queries
                driver.createHypertable("packets", "time","1 hour", new HyperIndex[]{
                        // Single column indexes to speed up queries
                        new HyperIndex("fast_scan_search", "packets", "time", List.of("scan_id"), false),
                        new HyperIndex("fast_smac_search", "packets", "time", List.of("source_mac"), false),
                        new HyperIndex("fast_dmac_search", "packets", "time", List.of("destination_mac"), false),

                        // Multi-column indexes to speed up queries
                        new HyperIndex("fast_scan_host_multi_search", "packets", "time", List.of("scan_id", "host_id"), false),
                        new HyperIndex("fast_scan_packet_multi_search", "packets", "time", List.of("scan_id", "packet_type"), false),
                        new HyperIndex("fast_scan_host_ip_multi_search", "packets", "time", List.of("scan_id", "host_id", "source_ip"), false),
                        new HyperIndex("fast_scan_host_mac_multi_search", "packets", "time", List.of("scan_id", "host_id", "source_mac"), false),
                });
                System.out.println("Hypertable 'packets' created successfully!");
            } else {
                System.out.println("Hypertable 'packets' already exists");
            }
        } catch (SQLException e) {
            e.printStackTrace();
            System.err.println("Error while connecting / interacting with TimescaleDB");
        }
    }
}
