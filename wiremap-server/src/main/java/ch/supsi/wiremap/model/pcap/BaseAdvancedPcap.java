package ch.supsi.wiremap.model.pcap;

import ch.supsi.wiremap.model.kaitai.BasePacket;
import ch.supsi.wiremap.model.kaitai.Pcap;

import java.util.List;

public interface BaseAdvancedPcap<T extends BasePacket> {
    public int getNumberOfPackets();
    public Pcap getBaseFile();
    public List<T> getPackets();
}
