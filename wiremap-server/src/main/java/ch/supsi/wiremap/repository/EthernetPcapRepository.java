package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.model.kaitai.Pcap;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;

import java.io.IOException;
import java.util.Objects;

public class EthernetPcapRepository {

    // Singleton Pcap repository
    private static EthernetPcapRepository instance;

    private EthernetPcapRepository() {
    }

    public static EthernetPcapRepository getInstance() {
        if (instance == null) {
            instance = new EthernetPcapRepository();
        }
        return instance;
    }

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
