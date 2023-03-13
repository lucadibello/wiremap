package ch.supsi.wiremap.service;

import ch.supsi.wiremap.exception.PcapReadException;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.repository.EthernetPcapRepository;

import java.io.IOException;

public class PcapService {

    private final EthernetPcapRepository ethernetPcapRepository;

    public PcapService() {
        this.ethernetPcapRepository = EthernetPcapRepository.getInstance();
    }

    public EthernetPcap readEthernetPcap(String path) throws PcapReadException {
        try {
            return ethernetPcapRepository.readPcap(path);
        } catch (IOException e) {
            throw new PcapReadException(e);
        }
    }
}
