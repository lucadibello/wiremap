package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.config.Tables;
import ch.supsi.wiremap.driver.TimescaleDriver;
import ch.supsi.wiremap.model.report.EasyPacket;
import org.springframework.stereotype.Repository;

import java.sql.SQLException;
import java.util.Iterator;

@Repository("packetRepository")
public class PacketRepository {

    private final TimescaleDriver driver;

    public PacketRepository(TimescaleDriver driver) {
        this.driver = driver;
    }

    public void saveAll(Iterable<EasyPacket> iterable) throws SQLException {
        // Save all packets into TimescaleDB packet's hypertable using its JDBC driver

        // FIXME: limit the number of packets to be inserted at once
        Iterator<EasyPacket> iterator = iterable.iterator();
        for (int i = 0; i < 100; i++) {
            if (!iterator.hasNext()) {
                break;
            }
            driver.insert(Tables.PACKETS_TABLE_NAME, iterator.next(), Tables::buildInsertPacketQuery);
            System.out.println("Inserted packet #" + i);
        }
    }
}
