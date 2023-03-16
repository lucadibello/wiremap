package ch.supsi.wiremap.service;

import ch.supsi.wiremap.model.storage.Host;
import ch.supsi.wiremap.repository.HostRepository;
import org.springframework.stereotype.Service;

@Service("hostService")
public class HostService {

    private final HostRepository hostRepository;

    public HostService(HostRepository hostRepository) {
        this.hostRepository = hostRepository;
    }

    public void saveAll(Iterable<Host> iterable) {
        hostRepository.saveAll(iterable);
    }
}
