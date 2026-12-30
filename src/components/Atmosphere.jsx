

import StarField from "./StarField";
import CometTrail from "./CometTrail";

function Atmosphere() {
  return (
    <>
      <StarField
        density={1}
        color="#fff8ec"
        twinkle={true}
      />

      <CometTrail
        color="#f5f1e8"
        enabled={true}
      />
    </>
  );
}

export default Atmosphere;
