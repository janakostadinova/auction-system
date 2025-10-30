package org.bidwise.core.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "auctions")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class AuctionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(mappedBy = "auction")
    @PrimaryKeyJoinColumn
    private ProductEntity product;

    private LocalDateTime timeOfStart;

    private LocalDateTime timeOfFinish;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_winner_id")
    private UserEntity userWinner;

    @OneToMany(mappedBy = "auction", fetch = FetchType.EAGER)
    private List<BidEntity> bids;

    public AuctionEntity(LocalDateTime timeOfStart, LocalDateTime timeOfFinish) {
        this.timeOfStart = timeOfStart;
        this.timeOfFinish = timeOfFinish;
    }
}
