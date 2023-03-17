package ch.supsi.wiremap.config;

import ch.supsi.wiremap.model.report.EasyPacket;

public class Tables {

    public static final String PACKETS_TABLE_NAME = "packet";

    public static final String PACKETS_TABLE_SQL = String.format("""
            CREATE TABLE IF NOT EXISTS %s (
                time BIGINT NOT NULL,
                scan_id INT NOT NULL,
                host_id INT NOT NULL,
                source_ip INET NOT NULL,
                destination_ip INET NOT NULL,
                source_mac MACADDR NOT NULL,
                destination_mac MACADDR NOT NULL,
                packet_type VARCHAR(255) NOT NULL,
                protocol VARCHAR(255) NOT NULL
            );
            """, PACKETS_TABLE_NAME);

    public static String buildHypertableConversionQuery(String tableName, String timestampColumnName, long timeChunkInterval) {
        return String.format(
            "SELECT create_hypertable('%s', '%s', chunk_time_interval => %d, if_not_exists => TRUE, migrate_data => FALSE, create_default_indexes => FALSE)",
            tableName, timestampColumnName, timeChunkInterval
        );
    }

    public static String buildInsertPacketQuery(EasyPacket p) {
        return "INSERT INTO " + PACKETS_TABLE_NAME + " (time, scan_id, host_id, source_ip, destination_ip, source_mac, destination_mac, packet_type, protocol) VALUES ("
                + "'" + p.getTransmissionTimestampMicroseconds() + "', "
                + (-1) + ", "
                + (-1) + ", "
                + "'" + p.getSourceIpAddress().getAddressString() + "', "
                + "'" + p.getDestinationIpAddress().getAddressString() + "', "
                + "'" + p.getSourceMacAddress().getAddressString() + "', "
                + "'" + p.getDestinationMacAddress().getAddressString() + "', "
                + "'" + p.getEthernetPacketType().getName() + "', "
                + "'" + p.getProtocol().getName() + "'"
                + ");";
    }
}
