package ch.supsi.wiremap.service;

import ch.supsi.wiremap.model.storage.Scan;
import ch.supsi.wiremap.repository.ScanRepository;
import org.springframework.stereotype.Service;

@Service("scanService")
public class ScanService {

    private final ScanRepository scanRepository;

    public ScanService(ScanRepository repository) {
        this.scanRepository = repository;
    }

    public void save(Scan scan) {
        scanRepository.save(scan);
    }
}
