PlayerEvents.loggedIn(event => {
    event.player.tell(["Welcome to ", Text.blue("Greg in The Sky Alpha")]);
    event.player.tell(["Report pack issues to ", Text
        .blue("the Discord").underlined()
        .clickOpenUrl("https://discord.gg/ekcF2kafTM")
        .hover("Click to go"), "."
    ]);
})
