import React from "react";
import "./DansFooterPlugin.css";

export type DansFooterPluginProps = {
  message: string;
};

const DansFooterPlugin: React.FC<DansFooterPluginProps> = ({ message }) => {
  return (
<div id="custom-footer">
    <div className="container">
        <div className="row">
            <div style={{ display: "none" }}>message: {message}</div> {/* hide that message */}
            {/* Start of row content */}
            <div className="col-lg-3 col-md-3 col-sm-6">
                <div className="h1">Contact and Support</div>
                <ul className="services">
                    <li>
                        <a href="https://dans.knaw.nl/en/contact/" target="_blank">
                            Contact
                        </a>
                    </li>
                    <li>
                        <a href="https://dans.knaw.nl/en/using-data-stations/" target="_blank">
                            Using the Services
                        </a>
                    </li>
                    <li>
                        <a href="https://dans.knaw.nl/en/legal-information/" target="_blank">
                            Legal Information
                        </a>
                    </li>
                    <li>
                        <a href="https://dans.knaw.nl/en/privacy-declaration/" target="_blank">
                            Privacy
                        </a>
                    </li>
                    <li>
                        <a href="https://dans.knaw.nl/en/disclaimer/" target="_blank">
                            Disclaimer
                        </a>
                    </li>
                </ul>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
                <div className="h1">About DANS</div>
                <ul>
                    <li>
                        <a href="https://dans.knaw.nl/en/about/" target="_blank">
                            Mission
                        </a>
                    </li>
                    <li>
                        <a href="https://dans.knaw.nl/en/about/team/" target="_blank">
                            Our Team
                        </a>
                    </li>
                    <li>
                        <a href="https://dans.knaw.nl/en/working-for-dans/" target="_blank">
                            Working for DANS
                        </a>
                    </li>
                </ul>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
                <div className="h1">Follow Us</div>
                <ul>
                    <li>
                        <a
                            href="https://dans.email-provider.eu/memberforms/subscribe/standalone/form/?a=vzl9su9xiv&amp;l=yy3ox9lfh8"
                            target="_blank"
                        >
                            <span className="footer_icons nieuwsbrief">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="24" height="24" rx="4" fill="#E5E7EB"/>
                                    <path d="M4 7.5V16.5C4 17.3284 4.67157 18 5.5 18H18.5C19.3284 18 20 17.3284 20 16.5V7.5C20 6.67157 19.3284 6 18.5 6H5.5C4.67157 6 4 6.67157 4 7.5ZM5.5 7.5L12 12.5L18.5 7.5" stroke="#00A7D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Newsletter DataLink
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.youtube.com/user/DANSDataArchiving" target="_blank">
                            <span className="footer_icons">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="24" height="24" rx="4" fill="#E5E7EB"/>
                                    <path d="M19.615 7.217c-.215-.81-.85-1.445-1.66-1.66C16.61 5.25 12 5.25 12 5.25s-4.61 0-5.955.307c-.81.215-1.445.85-1.66 1.66C4.08 8.563 4.08 12 4.08 12s0 3.437.305 4.783c.215.81.85 1.445 1.66 1.66C7.39 18.75 12 18.75 12 18.75s4.61 0 5.955-.307c.81-.215 1.445-.85 1.66-1.66.305-1.346.305-4.783.305-4.783s0-3.437-.305-4.783z" fill="#FF0000"/>
                                    <path d="M10.5 15.02V8.98L15.5 12l-5 3.02z" fill="#00A7D4"/>
                                </svg>
                                YouTube
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href="https://twitter.com/dans_knaw_nwo" target="_blank">
                            <span className="footer_icons">
                                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M20 2.5125C19.2651 2.85385 18.4739 3.08469 17.644 3.18783C18.4915 2.65739 19.1419 1.81629 19.4483 0.81434C18.6547 1.30549 17.7778 1.6628 16.841 1.85435C16.0944 1.02062 15.0273 0.5 13.8463 0.5C11.5819 0.5 9.74467 2.42163 9.74467 4.79144C9.74467 5.12788 9.77989 5.4545 9.85032 5.76884C6.4401 5.58957 3.41727 3.88281 1.39226 1.28339C1.03891 1.91943 0.836995 2.65739 0.836995 3.44323C0.836995 4.93142 1.56131 6.24525 2.66244 7.01513C1.99096 6.99426 1.35704 6.79903 0.802956 6.47978V6.53257C0.802956 8.6126 2.21752 10.3476 4.09579 10.7405C3.75183 10.8412 3.38909 10.8915 3.01462 10.8915C2.75048 10.8915 2.49222 10.8658 2.24218 10.8154C2.76457 12.5197 4.27892 13.7611 6.07501 13.7943C4.671 14.946 2.90074 15.6324 0.979042 15.6324C0.647998 15.6324 0.320479 15.6127 0 15.5735C1.81605 16.7891 3.9737 17.5 6.28984 17.5C13.8381 17.5 17.9644 10.9615 17.9644 5.28996C17.9644 5.10332 17.9609 4.91668 17.9539 4.73373C18.7556 4.12838 19.4518 3.37324 20 2.5125Z" fill="#00A7D4" />
                                </svg> Twitter
                            </span>
                        </a>
                    </li>
                </ul>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
                <div className="headless-column">
                    <p>
                        DANS is an institute of <br />
                        <a href="https://www.knaw.nl/en" target="_blank">
                            <strong>KNAW</strong>
                        </a>
                        and
                        <a href="https://www.nwo.nl/en" target="_blank">
                            <strong>NWO</strong>
                        </a>
                    </p>
                </div>
            </div>
            {/* End of row content */}
        </div>
    </div>
</div>
  );
};

export default DansFooterPlugin;