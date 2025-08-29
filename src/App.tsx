import { Sheet } from "@silk-hq/components";
import { useState } from "react";

function App() {
  const [presented, setPresented] = useState(false);
  const [activeDetent, setActiveDetent] = useState(0);

  return (
    <main
      style={{
        height: "100%",
        width: "100%",
        display: "grid",
        placeContent: "center",
      }}
    >
      <div style={{ width: "100%", background: "red" }}>
        <Sheet.Root
          license="non-commercial"
          presented={presented}
          onPresentedChange={setPresented}
          activeDetent={activeDetent}
          onActiveDetentChange={setActiveDetent}
        >
          <Sheet.Trigger style={{ background: "red" }}>Open</Sheet.Trigger>
          <Sheet.Portal>
            <Sheet.View
              detents={["50vh", "100vh"]}
              nativeEdgeSwipePrevention={true}
            >
              <Sheet.Backdrop themeColorDimming="auto" />
              <Sheet.Content>
                <Sheet.BleedingBackground />
                Some content
                <button onClick={() => setActiveDetent(2)}>
                  trigger 2nd detent
                </button>
              </Sheet.Content>
            </Sheet.View>
          </Sheet.Portal>
        </Sheet.Root>
      </div>
    </main>
  );
}

export default App;
