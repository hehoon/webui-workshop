import {h, switchCase} from '/js/src/index.js';
import aboutContent from './about/aboutPage.js';
import homeContent from './home/homePage.js';

/**
 * Main view layout
 * @return {vnode} application view to be drawn according to model
 */
export default (model) => [
    h('.flex-column.absolute-fill', [
        header(model),
        content(model)
    ])
];

/**
 * Top header of the page
 * @return {vnode}
 */
const header = (model) => {
    const textArray = [
        `Welcome to your ${model.router.params.page} page.`,
    ];

    if (Number.isInteger(model.randomNumber)) {
        textArray.push(`Enjoy this random number: ${model.randomNumber}`);
    }

    return h('.p2.shadow-level2.level2.danger', {
        style: 'display: flex; justify-content: center',
    }, textArray.join(' '));
}

/**
 * Page content
 * @return {vnode}
 */
const content = (model) => {
    return h('div', [
        switchCase(
            model.router.params.page,
            {
                home: homeContent,
                about: aboutContent,
            },
            h('p', 'print default'),
        )(model),
    ]);
}
