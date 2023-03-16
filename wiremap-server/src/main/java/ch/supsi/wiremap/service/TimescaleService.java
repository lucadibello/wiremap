package ch.supsi.wiremap.service;

import ch.supsi.wiremap.config.Tables;
import ch.supsi.wiremap.driver.TimescaleDriver;
import ch.supsi.wiremap.driver.core.HyperIndex;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.List;

@Service
public class TimescaleService {

    private final TimescaleDriver driver;

    public TimescaleService(TimescaleDriver driver) {
        this.driver = driver;
    }

    public void printDriverInfo() {
        System.out.println("=== TIMESCALE DRIVER INFORMATION ===");
        System.out.println(" - Driver name: " + driver.getDriverName());
        System.out.println(" - URL: " + driver.getUrl());
        System.out.println(" - Username: " + driver.getUser());
        System.out.println("====================================");
    }

    /**
     * Create a hypertable to store packets if it does not exist.
     */
    public void createPacketHypertable() {
        // Try with resources to connect to TimescaleDB using driver
        try {
            // If table does not exist, create it
            if (!driver.doesTableExist(Tables.PACKETS_TABLE_NAME)) {
                System.out.println("Creating hypertable 'packets'...");
                // driver.createHypertable("packets", "time", "device_id");
                driver.createTable(Tables.PACKETS_TABLE_NAME, Tables.PACKETS_TABLE_SQL);
                // Now, convert the table into a hypertable to enable time-series queries
                driver.createHypertable(Tables.PACKETS_TABLE_NAME, "time","1 hour", new HyperIndex[]{
                        // Single column indexes to speed up queries
                        new HyperIndex("fast_scan_search", Tables.PACKETS_TABLE_NAME, "time", List.of("scan_id"), false),
                        new HyperIndex("fast_smac_search", Tables.PACKETS_TABLE_NAME, "time", List.of("source_mac"), false),
                        new HyperIndex("fast_dmac_search", Tables.PACKETS_TABLE_NAME, "time", List.of("destination_mac"), false),

                        // Multi-column indexes to speed up queries
                        new HyperIndex("fast_scan_host_multi_search", Tables.PACKETS_TABLE_NAME, "time", List.of("scan_id", "host_id"), false),
                        new HyperIndex("fast_scan_packet_multi_search", Tables.PACKETS_TABLE_NAME, "time", List.of("scan_id", "packet_type"), false),
                        new HyperIndex("fast_scan_host_ip_multi_search", Tables.PACKETS_TABLE_NAME, "time", List.of("scan_id", "host_id", "source_ip"), false),
                        new HyperIndex("fast_scan_host_mac_multi_search", Tables.PACKETS_TABLE_NAME, "time", List.of("scan_id", "host_id", "source_mac"), false),
                });
                System.out.printf("Hypertable '%s' created successfully! Happy querying!\n", Tables.PACKETS_TABLE_NAME);
            } else {
                System.out.printf("Hypertable '%s' already exists. Skipping creation...\n", Tables.PACKETS_TABLE_NAME);
            }
        } catch (SQLException e) {
            e.printStackTrace();
            System.err.println("Error while connecting / interacting with TimescaleDB");
        }
    }
}
