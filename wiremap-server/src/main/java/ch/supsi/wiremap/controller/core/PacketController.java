package ch.supsi.wiremap.controller.core;

import ch.supsi.wiremap.exception.PacketHypertableInsertException;
import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.service.PacketService;
import org.springframework.stereotype.Controller;

@Controller("packetController")
public class PacketController {

    private final PacketService service;

    public PacketController(PacketService service) {
        this.service = service;
    }

    public void savePackets(Iterable<EasyPacket> hosts) throws PacketHypertableInsertException {
        service.savePackets(hosts);
    }
}
