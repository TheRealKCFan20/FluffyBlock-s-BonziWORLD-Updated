const { Webhook, MessageBuilder } = require("discord-webhook-node");

const webhookUrl = process.env.BONZI_DISCORD_WEBHOOK_URL || "https://discord.com/api/webhooks/1522708761179979846/KXQfvvTY3Gpr8Q5rZwVvilVZBOKdkFWNbrcrxaKBJFfgxywrs-Uoxh_-9x6lGVLjBqI6";

const hook = new Webhook(webhookUrl);

function sendMessage(content, options = {}) {
    if (!content) return Promise.resolve();

    let message = new MessageBuilder().setText(content);

    if (options.title) {
        message = message.setTitle(options.title);
    }

    if (options.description) {
        message = message.setDescription(options.description);
    }

    if (options.color) {
        message = message.setColor(options.color);
    }

    return hook.send(message).catch((err) => {
        console.error("Discord webhook error:", err);
    });
}

module.exports = {
    sendMessage
};
