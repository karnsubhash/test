import React from "react";
import EditPdf from "./EditPdf";
import BpscCurrentAffairs from "./Home";
import ImportantPoints from "./ImportantPoints";
import Map from "./Map";
import BpscTest from "./BPSC_TEST";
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
      // case "APFC_NOTES":
      //   return <APFC_NOTES />;
      case "APFC_PYQ":
        return <APFC_PYQ />;
      case "BPSC_CURRENT_AFFAIRS":
        return <BpscCurrentAffairs />;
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
        <div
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
        </div>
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
        </div>
        </div>
        <button
          onClick={() => window.location.reload()}
          title="Reload page"
          aria-label="Reload page"
          style={{
            flex: "0 0 auto",
            margin: "0 8px",
            width: 36,
            height: 36,
            fontSize: 20,
            lineHeight: 1,
            border: "1px solid #ddd",
            borderRadius: 8,
            background: "#fff",
            cursor: "pointer",
          }}
        >
          ⟳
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

export default Index;
