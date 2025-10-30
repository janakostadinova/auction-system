package org.bidwise.core.repository;


import org.bidwise.core.entity.FinishedProductEntity;
import org.bidwise.core.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FinishedProductRepository extends JpaRepository<FinishedProductEntity, Long> {

    List<FinishedProductEntity> findAllByUserOwner(UserEntity userOwner);
}