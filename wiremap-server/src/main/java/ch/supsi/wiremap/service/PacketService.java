package ch.supsi.wiremap.service;

import ch.supsi.wiremap.exception.PacketHypertableInsertException;
import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.repository.PacketRepository;
import org.springframework.stereotype.Service;

import java.sql.SQLException;

@Service("packetService")
public class PacketService {

    private final PacketRepository repository;

    public PacketService(PacketRepository repository) {
        this.repository = repository;
    }

    public void savePackets(Iterable<EasyPacket> packets) throws PacketHypertableInsertException {
        try {
            repository.saveAll(packets);
        } catch (SQLException ex) {
            throw new PacketHypertableInsertException(ex.getMessage(), ex);
        }
    }
}
