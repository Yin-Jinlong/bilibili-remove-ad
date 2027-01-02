const config = {
    removeFloorSingleCard: true,
    removeAdBlockTips: true,
}


function rm(dom: Element) {
    dom.remove();
}

const query = (node: ParentNode, selector: string): Element => node.querySelector(selector) as Element

function removeFloorSingleCards() {
    if (!config.removeFloorSingleCard) return
    let container = query(document, '.feed2 .container')
    container.querySelectorAll('.floor-single-card').forEach(rm)
}

function run() {

    if (config.removeAdBlockTips)
        removeAdBlockTips()

    const c = () => query(document, '.feed2 .container')

    /**
     * 监听卡片元素容器
     * @param container 卡片元素容器
     */
    const listen = (container?: Element) => {
        if (!container) {
            setTimeout(run, 500)
            return
        }

        function remove() {
            document.querySelectorAll('.palette-button-wrap .fixed-card').forEach(rm)

            let list = container!.querySelectorAll('.bili-feed-card>div:last-child>div:empty,.bili-video-card__stats--left:empty')
            for (let i = 0; i < list.length; i++) {
                let p = list[i].parentElement
                while (p?.className?.includes('feed-card') === false) {
                    p = p.parentElement!!
                }
                if (p?.parentElement?.className.includes('feed-card'))
                    p = p.parentElement
                p?.remove()
            }
        }

        new MutationObserver((_) => {
            remove()
            removeFloorSingleCards()
        }).observe(container, {
            childList: true,
        })
        remove()
        removeFloorSingleCards()
    }

    listen(c())
}

function removeAdBlockTips() {
    const div = document.querySelector('.adblock-tips')
    div?.remove()
}

run()

