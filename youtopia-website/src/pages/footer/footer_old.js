import React from "react";
import pages from "../../resources/pages.json";
import { useRouter } from "next/router";



export default function FooterOld() {

    const menuItems = pages.websites;
    const router = useRouter();

    let previousPage;
    let nextPage;


    // use the router to find the current page
    if (router) {
        // find the page before and after the current page
        const currentPageIndex = menuItems.findIndex(item => item.link === router.pathname);
        // if the current page is the first or last one, look at the other end of the array
        previousPage = currentPageIndex === 0 ? menuItems[menuItems.length - 1] : menuItems[currentPageIndex - 1];
        nextPage = currentPageIndex === menuItems.length - 1 ? menuItems[0] : menuItems[currentPageIndex + 1];
    }

    return (
        <footer>
            <div className="footer">
                <div className="footer_item">
                        {previousPage && (
                            <a href={previousPage.link}>
                                <p className="footer_item_title">← {previousPage.name}</p>
                            </a>
                        )}
                </div>
                <div className="footer_item">
                    <a href="/">
                        <p className="footer_item_title">Youtopia</p>
                    </a>
                </div>
                <div className="footer_item">
                        {nextPage && (
                        <a href={nextPage.link}>
                            <p className="footer_item_title">{nextPage.name} →</p>
                        </a>
                    )}

                </div>
            </div>
        </footer>
    );
}