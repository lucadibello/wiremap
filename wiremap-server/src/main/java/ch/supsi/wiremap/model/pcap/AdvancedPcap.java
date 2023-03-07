package ch.supsi.wiremap.model.pcap;

import ch.supsi.wiremap.model.kaitai.BasePacket;
import ch.supsi.wiremap.model.kaitai.Pcap;

public abstract class AdvancedPcap<T extends BasePacket> implements BaseAdvancedPcap<T> {
    private final Pcap file;

    protected AdvancedPcap(Pcap file) {
        this.file = file;
    }

    public Pcap getBaseFile() {
        return file;
    }

    public int getNumberOfPackets() {
        return getBaseFile().packets().size();
    }


}
