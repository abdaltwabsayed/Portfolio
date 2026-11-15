import clouds from '../../assets/living/clouds.jpg';
import forest from '../../assets/living/forest.svg';
import stars from '../../assets/living/stars.jpg';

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
        <img className="scene-clouds" src={clouds} alt="" />
      </div>
      <div className="scene-night">
        <Trees />
        <img className="scene-stars" src={stars} alt="" />
      </div>
    </div>
  );
}
