<?php
/**
 * Booking form settings.
 * Fill this file in on your hosting. Never publish real tokens in a public repository.
 */

return [
    // Where requests go: 'telegram', 'email' or 'both'
    'mode' => 'telegram',

    // ---- Telegram ----
    // 1. Create a bot with @BotFather and copy its token.
    // 2. Send any message to your bot, then open
    //    https://api.telegram.org/bot<TOKEN>/getUpdates  and copy "chat":{"id": ...}
    //    (for a group: add the bot to the group; group ids start with -100...)
    'telegram_token'   => '',   // e.g. '123456789:AAH...'
    'telegram_chat_id' => '',   // e.g. '123456789' or '-1001234567890'

    // ---- Email ----
    'mail_to'   => 'you@example.com',          // where requests arrive
    'mail_from' => 'no-reply@your-domain.com', // must be an address on your site's domain

    'site_name' => 'Villa Mororejo',
];
