package org.bidwise.producer.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.AllArgsConstructor;
import org.bidwise.producer.dto.BidRequest;
import org.bidwise.producer.rabbitmq.BidMessage;
import org.springframework.amqp.core.AmqpTemplate;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
@AllArgsConstructor
public class BidService {

    private final AmqpTemplate amqpTemplate;
    private final RabbitAdmin rabbitAdmin;
    private final ObjectMapper objectMapper;

    public String addBid(BidRequest bidRequest) throws IOException {
        String responseQueueName = "responseQueue." + bidRequest.getUsername();
        rabbitAdmin.declareQueue(new Queue(responseQueueName, true));

        BidMessage bidMessage = new BidMessage(bidRequest.getUsername(), bidRequest.getProductId(), bidRequest.getPrice(), "", responseQueueName);
        String message = objectMapper.writeValueAsString(bidMessage);
        amqpTemplate.convertAndSend("q.product" + bidRequest.getProductId(), message);

        Message responseMessage;

        while ((responseMessage = amqpTemplate.receive(responseQueueName)) == null) {
        }

        BidMessage response = objectMapper.readValue(responseMessage.getBody(), BidMessage.class);

        rabbitAdmin.deleteQueue(responseQueueName);
        return response.getResponse();
    }

}