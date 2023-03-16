package ch.supsi.wiremap.controller.core;

import ch.supsi.wiremap.exception.PcapReadException;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.service.PcapService;
import org.springframework.stereotype.Controller;

@Controller("pcapController")
public class PcapController {

    private final PcapService pcapService;

    public PcapController(PcapService service) {
        this.pcapService = service;
    }

    public EthernetPcap readEthernetPcap(String path) throws PcapReadException {
        return pcapService.readEthernetPcap(path);
    }
}
