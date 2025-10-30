import { Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

let client = null;

export const connect = (onMessage) => {
  client = Stomp.over(() => new SockJS('http://localhost:8082/ws-message'));

  client.connect({}, (frame) => {
    console.log('Connected: ' + frame);
    client.subscribe('/price-update', (message) => {
      if (message.body) {
        try {
          const parsedMessage = JSON.parse(message.body);
          onMessage(parsedMessage);
        } catch (error) {
          console.error('Error parsing message body:', error);
        }
      }
    });
  }, (error) => {
    console.error('Error connecting to WebSocket:', error);
  });
};

export const disconnect = () => {
  if (client !== null) {
    client.disconnect(() => {
      console.log('Disconnected');
    });
  }
};
