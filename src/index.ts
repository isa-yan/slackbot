import {App} from "@slack/bolt"
import {config} from "dotenv"

config()

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret:process.env.SLACK_SIGNING_SECRET!,

});

(async()=>{
    app.event('member_joined_channel',async({event,say})=>{
        if(event.channel===process.env.CHANNEL_ID){
            await say(`<hi @${event.user} welcome to the reia of whimsy and funria!>`)
        }
    });

    app.message('meow', async ({ message, say }) => {
        await say(`meow`);
        await say(`haha get meowed ehe`);
    });

    app.message('woof', async ({ message, say }) => {
        await say(`hhmmmmmmmmmm puppy spotteeeed :#`);
    });

    app.message('why were u made :3', async ({ message, say }) => {
        await say(`advent day 4 it was painful but slack is interesting`);
    });

    app.event('reaction_added',async({event, say}) => {
        if(event.reaction==="katethumbsup"){
            await say('KAAAATETETTETETTETTTTTETTETT caulfield SPOTTEEEEED');
        }
    });

    await app.start(process.env.PORT||3000)
    
    app.logger.info("your slack bot is running")
})();