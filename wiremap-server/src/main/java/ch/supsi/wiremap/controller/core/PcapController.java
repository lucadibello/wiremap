package ch.supsi.wiremap.controller.core;

import ch.supsi.wiremap.exception.PcapReadException;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.service.PcapService;

public class PcapController {

    private final PcapService pcapService;

    public PcapController() {
        this.pcapService = new PcapService();
    }

    public EthernetPcap readEthernetPcap(String path) throws PcapReadException {
        return pcapService.readEthernetPcap(path);
    }
}
