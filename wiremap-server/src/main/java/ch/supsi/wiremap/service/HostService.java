package ch.supsi.wiremap.service;

import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.model.report.core.NetworkHost;
import ch.supsi.wiremap.model.storage.Host;
import ch.supsi.wiremap.repository.HostRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service("hostService")
public class HostService {

    private final HostRepository hostRepository;

    public HostService(HostRepository hostRepository) {
        this.hostRepository = hostRepository;
    }

    public void saveAll(Iterable<Host> iterable) {
        hostRepository.saveAll(iterable);
    }

    public List<EasyPacket> extractPackets(Iterable<NetworkHost> hosts) {
        // Merge all hosts' packets into a single list
        final List<EasyPacket> packets = new ArrayList<>();
        for (NetworkHost host : hosts) {
            packets.addAll(host.getPackets());
        }
        return packets;
    }
}
