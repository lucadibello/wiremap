package ch.supsi.wiremap.service;

import ch.supsi.wiremap.exception.PcapReadException;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.repository.EthernetPcapRepository;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service("pcapService")
public class PcapService {

    private final EthernetPcapRepository ethernetPcapRepository;

    public PcapService(EthernetPcapRepository repository) {
        this.ethernetPcapRepository = repository;
    }

    public EthernetPcap readEthernetPcap(String path) throws PcapReadException {
        try {
            return ethernetPcapRepository.readPcap(path);
        } catch (IOException e) {
            throw new PcapReadException(e);
        }
    }
}
