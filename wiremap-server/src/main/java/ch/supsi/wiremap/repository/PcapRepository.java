package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.model.kaitai.Pcap;

import java.io.IOException;

public class PcapRepository {
    public Pcap readFile(String pcapFilePath) throws IOException {
        return Pcap.fromFile(pcapFilePath);
    }
}
