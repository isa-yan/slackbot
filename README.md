# slack bot

a silly little slack bot made for the reia of whimsy and funria

## what it does

- welcomes people when they join a specific channel
- responds with meow when someone says meow
- responds to woof with a puppy spotted message
- responds to why were u made :3 with a little story about how the bot was made
- detects the katethumbsup reaction and announces a caulfield spotted moment

## setup

1. clone the repository
2. install the dependencies using npm install
3. create a `.env` file
4. add the following environment variables

```env
SLACK_BOT_TOKEN=your_bot_token
SLACK_SIGNING_SECRET=your_signing_secret
CHANNEL_ID=your_channel_id
PORT=3000
```

5. start the bot using npm start

## made with

- nodejs
- typescript
- slack bolt
- dotenv

## important

make sure the slack app has the necessary permissions and event subscriptions enabled or the bot will probably sit there doing absolutely nothing

made with questionable amounts of whimsy and funria
