package ch.supsi.wiremap.model.pcap;

import ch.supsi.wiremap.model.kaitai.EthernetFrame;
import ch.supsi.wiremap.model.kaitai.Pcap;

import java.util.List;

public class EthernetPcap extends AdvancedPcap<EthernetFrame> {

    protected EthernetPcap(Pcap file) {
        super(file);

        // Ensure that the passed pcap file is type Ethernet
        if (!file.hdr().network().name().equals("ETHERNET")) {
            throw new IllegalArgumentException("The specified pcap file is not of type Ethernet. Please, use the right pcap utility class.");
        }
    }

    @Override
    public List<EthernetFrame> getPackets() {
        return super.getBaseFile().packets();
    }
}
