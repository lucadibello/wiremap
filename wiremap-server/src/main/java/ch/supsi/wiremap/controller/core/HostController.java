package ch.supsi.wiremap.controller.core;


import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.model.report.core.NetworkHost;
import ch.supsi.wiremap.model.storage.Host;
import ch.supsi.wiremap.service.HostService;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller("hostController")
public class HostController {

    private final HostService hostService;

    public HostController(HostService hostService) {
        this.hostService = hostService;
    }

    public void saveAll(Iterable<Host> iterable) {
        hostService.saveAll(iterable);
    }

    public List<EasyPacket> extractPackets(Iterable<NetworkHost> hosts) {
        return hostService.extractPackets(hosts);
    }
}
