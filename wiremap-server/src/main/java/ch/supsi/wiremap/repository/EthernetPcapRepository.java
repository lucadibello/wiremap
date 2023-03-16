package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.model.kaitai.Pcap;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.util.Objects;

@Repository("pcapRepository")
public class EthernetPcapRepository {

    public EthernetPcap readPcap(final String filepath) throws IOException {
        // Extract filename from filepath
        String filename = filepath.substring(filepath.lastIndexOf("/") + 1);

        // Read the pcap file and return an instance of EthernetPcap
        return new EthernetPcap(
            Pcap.fromFile(Objects.requireNonNull(getClass().getClassLoader().getResource(filepath)).getPath()),
            filename
        );
    }
}
