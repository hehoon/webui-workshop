import { h, iconPerson, info } from '/js/src/index.js';

export default (model) => {
    return h('div', [
        aboutAnchor(model),
        usernameView(model),
    ]);
};

/**
 * About button
 */
const aboutAnchor = (model) =>
    h(
        'button',
        {
            onclick: () => {
                const page = 'about';
                console.log(`Clicked ${page} anchor. Navigating to the ${page} page...`);
                model.router.go(`?page=${page}`, false, false);
            },
        },
        [
            info(),
            ' About',
        ],
    );

/**
 * Username button + placeholder
 */
const usernameView = (model) => {
    return h('div', [
        h('label', `Current user: ${model.home.getUserName()}`),

        h(
            'button',
            {
                onclick: () => {
                    const usernameText = model.session.username || 'No username found';
                    console.log('Setting username to', usernameText);
                    model.home.setUserName(usernameText)
                },
            },
            [iconPerson(), ' Load username']
        ),
    ]);
};
