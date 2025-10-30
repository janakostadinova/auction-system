package org.bidwise.core.repository;

import org.bidwise.core.entity.ProductEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<ProductEntity, Long> {

    Page<ProductEntity> findAllByCategoryIdAndFinishedAuction(Long categoryId, Pageable pageable, boolean finishedAuction);

    Page<ProductEntity> findAllByFinishedAuction(boolean finishedAuction, Pageable pageable);

    List<ProductEntity> findAllByFinishedAuction(boolean finishedAuction);

}
