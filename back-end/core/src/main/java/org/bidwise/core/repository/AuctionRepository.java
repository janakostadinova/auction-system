package org.bidwise.core.repository;


import org.bidwise.core.entity.AuctionEntity;
import org.bidwise.core.entity.ProductEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AuctionRepository extends JpaRepository<AuctionEntity, Long> {

    AuctionEntity findByProduct(ProductEntity product);
}
