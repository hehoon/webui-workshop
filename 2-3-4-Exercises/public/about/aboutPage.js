import {h, iconHome} from '/js/src/index.js';

export default (model) => {
    return h('div', [
        homeAnchor(model),
        h('h2', 'About Page'),
        h(
            'button',
            {
                onclick: () => {
                    console.log('Loading details...');
                    model.about.getDetails();
                },
            },
            'Load Details'
        ),
        detailsTable(model),
    ]);
};

/**
 * Home button
 */
const homeAnchor = (model) =>
    h(
        'button',
        {
            onclick: () => {
                const page = 'home';
                console.log(`Clicked ${page} anchor. Navigating to the ${page} page...`);
                model.router.go(`?page=${page}`, false, false);
            },
        },
        [iconHome(), ' Home'],
    );

/**
 * Build table from details
 */
const detailsTable = (model) => {
    const result = model.about.getDetailsViewModel();
    if (result.type === 'message') {
        return h('p', result.content); // show the message
    }

    // Dynamically generate headers from keys of the first object
    const headers = Object.keys(result.content[0])
        .map(key =>
            h(
                'th',
                {
                    style: 'text-transform: capitalize;',
                },
                key,
            )
        );

    return h('table', [
        h(
            'thead',
            h('tr', headers),
        ),
        h(
            'tbody',
            result.content.map(row =>
                h('tr', Object.values(row).map(value => h('td', value)))
            ),
        ),
    ]);
};
