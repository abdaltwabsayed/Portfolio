import birds from '../../assets/living/birds.svg';
import forest from '../../assets/living/forest.svg';
import owl from '../../assets/living/owl.svg';

function Trees() {
  return (
    <>
      <img className="scene-tree scene-tree-left" src={forest} alt="" />
      <img className="scene-tree scene-tree-right" src={forest} alt="" />
    </>
  );
}

export default function LivingBackground() {
  return (
    <div className="living-background" aria-hidden="true">
      <div className="scene-day">
        <Trees />
        <img className="scene-birds" src={birds} alt="" />
      </div>
      <div className="scene-night">
        <Trees />
        <img className="scene-owl" src={owl} alt="" />
      </div>
    </div>
  );
}
