import React from "react";
import EditPdf from "./EditPdf";
// import BpscCurrentAffairs from "./Home";
import ImportantPoints from "./ImportantPoints";
import Map from "./Map";
import BpscTest from "./BPSC_TEST";
import CurrentAffairsTest from "./CURRENT_AFFAIRS_TEST";
import BpscHistoryTest from "./BPSC_HISTORY_TEST";
import BpscScienceTest from "./BPSC_SCIENCE_TEST";
import APFC_PYQ from "./APFC_PYQ";
// import APFC_NOTES from "./APFC_NOTES";
import APFC_ENGLISH from "./APFC_ENGLISH/intex";
// import RootFlashcards from "./RootWords";
// import Pestel from "./PESTEL";
// import CSE_PYQ from "./CSE_PYQ/TestSeries";

const navStyle = {
  padding: 5,
  fontSize: 20,
  cursor: "pointer",
  flex: "0 0 auto",
  margin: 2,
  // backgroundColor: "darkOrange",
  borderRadius: 5,
};
const Index = () => {
  const [selectedMenu, setSelectedMenu] = React.useState("BPSC_TEST");
  const headerRef = React.useRef(null);
  const [reloading, setReloading] = React.useState(false);

  // Spin the icon briefly so the tap feels acknowledged, then reload.
  const reload = () => {
    setReloading(true);
    setTimeout(() => window.location.reload(), 350);
  };

  // Publish the header height as --app-header-h so pages can place their own
  // sticky bars just below the fixed header.
  React.useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return undefined;
    const update = () =>
      document.documentElement.style.setProperty(
        "--app-header-h",
        `${el.offsetHeight}px`,
      );
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const getItem = () => {
    switch (selectedMenu) {
      case "BPSC_TEST":
        return <BpscTest />;
      case "CURRENT_AFFAIRS_TEST":
        return <CurrentAffairsTest />;
      case "BPSC_HISTORY":
        return <BpscHistoryTest />;
      case "BPSC_SCIENCE_TEST":
        return <BpscScienceTest />;
      // case "APFC_NOTES":
      //   return <APFC_NOTES />;
      case "APFC_PYQ":
        return <APFC_PYQ />;
      // case "BPSC_CURRENT_AFFAIRS":
      //   return <BpscCurrentAffairs />;
      case "MAP":
        return <Map />;
      case "IMPORTANT_POINTS":
        return <ImportantPoints />;
      case "APFC_ENGLISH":
        return <APFC_ENGLISH />;
      case "EDIT_PDF":
        return <EditPdf />;
      // case "ROOT_WORDS":
      //   return <RootFlashcards />;
      // case "PESTEL":
      //   return <Pestel />;
      // case "CSE_PYQ":
      //   return <CSE_PYQ />;
      default:
    }
  };

  // const shutDownNow = async () => {
  //   try {
  //     await instance.get("/shutDown");
  //   } catch (error) {
  //     console.error("An error occurred:", error);
  //     // throw error;
  //   }
  // };

  return (
    <div>
      <style>{reloadStyles}</style>
      {/* <div style={{ height: "100px", textAlign: "center", fontSize: 60 }}>
        CRL PROJECTS
      </div> */}
      <div
        ref={headerRef}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 900,
          width: "100%",
          backgroundColor: "#fff",
          boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ flex: 1, minWidth: 0, overflowX: "auto", whiteSpace: "nowrap" }}>
        <div
          style={{
            display: "flex",
            width: "max-content",
            margin: "0 auto",
          }}
        >
        <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "BPSC_TEST" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("BPSC_TEST")}
        >
          BPSC Test
        </div>
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "APFC_NOTES" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("APFC_NOTES")}
        >
          APFC Notes
        </div> */}
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "ROOT_WORDS" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("ROOT_WORDS")}
        >
          Root Words
        </div> */}
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "PESTEL" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("PESTEL")}
        >
          PESTEL
        </div> */}
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "APFC_PYQ" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("APFC_PYQ")}
        >
          APFC PYQ
        </div> */}
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "BPSC_CURRENT_AFFAIRS"
                ? "lightSkyBlue"
                : "darkOrange",
          }}
          onClick={() => setSelectedMenu("BPSC_CURRENT_AFFAIRS")}
        >
          BPSC Current Affairs
        </div> */}
        <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "MAP" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("MAP")}
        >
          Map
        </div>
        <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "IMPORTANT_POINTS"
                ? "lightSkyBlue"
                : "darkOrange",
          }}
          onClick={() => setSelectedMenu("IMPORTANT_POINTS")}
        >
          Important Points
        </div>
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "APFC_ENGLISH" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("APFC_ENGLISH")}
        >
          APFC English
        </div> */}
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "EDIT_PDF" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("EDIT_PDF")}
        >
          Edit Pdf
        </div> */}
        {/* <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "CSE_PYQ" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("CSE_PYQ")}
        >
          CSE PYQ
        </div> */}
        <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "CURRENT_AFFAIRS_TEST"
                ? "lightSkyBlue"
                : "darkOrange",
          }}
          onClick={() => setSelectedMenu("CURRENT_AFFAIRS_TEST")}
        >
          Current Affairs Test
        </div>
        <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "BPSC_HISTORY" ? "lightSkyBlue" : "darkOrange",
          }}
          onClick={() => setSelectedMenu("BPSC_HISTORY")}
        >
          BPSC History
        </div>
        <div
          style={{
            ...navStyle,
            backgroundColor:
              selectedMenu === "BPSC_SCIENCE_TEST"
                ? "lightSkyBlue"
                : "darkOrange",
          }}
          onClick={() => setSelectedMenu("BPSC_SCIENCE_TEST")}
        >
          BPSC Science
        </div>
        </div>
        </div>
        <button
          className={`app-reload${reloading ? " spinning" : ""}`}
          onClick={reload}
          title="Reload page"
          aria-label="Reload page"
          disabled={reloading}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M20 12a8 8 0 1 1-2.34-5.66"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path d="M20.5 3.5v5h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {getItem()}

      {/* <embed
        src={PDF + "#toolbar=0"}
        type="application/pdf"
        height={800}
        width={"100%"}
      /> */}
      {/* <Button onClick={shutDownNow}>Shut Down</Button> */}
    </div>
  );
};

const reloadStyles = `
.app-reload {
  flex: 0 0 auto;
  margin: 0 8px;
  width: 40px;
  height: 40px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  color: #fff;
  background: linear-gradient(145deg, #ffa53d 0%, #ff8c00 45%, #e8590c 100%);
  box-shadow: 0 3px 10px rgba(232, 89, 12, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  -webkit-appearance: none;
  appearance: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
}
.app-reload svg { transition: transform 0.4s ease; }
@media (hover: hover) {
  .app-reload:hover { filter: brightness(1.06); box-shadow: 0 5px 14px rgba(232, 89, 12, 0.45), inset 0 1px 0 rgba(255,255,255,.35); }
  .app-reload:hover svg { transform: rotate(90deg); }
}
.app-reload:active { transform: scale(0.9); box-shadow: 0 1px 4px rgba(232, 89, 12, 0.4); }
.app-reload:focus-visible { outline: 3px solid rgba(135, 206, 250, 0.9); outline-offset: 2px; }
.app-reload:disabled { cursor: default; }
.app-reload.spinning svg { animation: app-reload-spin 0.6s linear infinite; }
@keyframes app-reload-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .app-reload, .app-reload svg { transition: none; }
  .app-reload.spinning svg { animation: none; }
}
`;

export default Index;
