import clouds from '../../assets/living/clouds.jpg';
import forest from '../../assets/living/forest.svg';
import stars from '../../assets/living/stars.webp';

// Trees are CSS masks (not <img>), so their colour comes from a theme token
// instead of fragile filter chains.
function Trees() {
  const style = { '--forest': `url(${forest})` };
  return (
    <>
      <span className="scene-tree scene-tree-left" style={style} />
      <span className="scene-tree scene-tree-right" style={style} />
    </>
  );
}

export default function LivingBackground() {
  return (
    <div className="living-background" aria-hidden="true">
      <div className="scene-day">
        <img className="scene-clouds" src={clouds} alt="" />
        <Trees />
      </div>
      <div className="scene-night">
        <img className="scene-stars" src={stars} alt="" />
        <Trees />
      </div>
    </div>
  );
}