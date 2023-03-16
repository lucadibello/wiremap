package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.model.storage.Scan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository("scanRepository")
public interface ScanRepository extends JpaRepository<Scan, Integer> {
}
