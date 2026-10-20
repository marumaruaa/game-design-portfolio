import { ProjectGallery } from '../components/ProjectGallery';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { site } from '../data/site';
import { asset, MediaView, Placeholder } from '../components/Media';
import { Seo } from '../components/Seo';
export function External({url,children}:{url?:string;children:React.ReactNode}){return url?<a className="button secondary" href={url} target="_blank" rel="noreferrer">{children} ↗</a>:null;}
export function Home(){const featured=projects.find(p=>p.featured&&p.visible!==false);const others=projects.filter(p=>!p.featured&&p.visible!==false);
return <><Seo/><section id="home" className="hero"><div className={`hero-art${site.heroMedia ? ' hero-art-media' : ''}`} aria-hidden="true">{site.heroMedia?<MediaView media={site.heroMedia} hero/>:<><div className="hero-orbit"/><span className="hero-symbol">+</span><div className="coordinate">DESIGN / DEVELOP / PLAY<br/>37° → NEXT EXPERIENCE</div></>}</div><div className="hero-content"><p className="eyebrow"><span className="dot"/> GAME DESIGN PORTFOLIO</p><h1>{profile.englishName.split(' ').slice(0,2).join(' ')}<br/><span>{profile.englishName.split(' ').slice(2).join(' ')}</span><span className="korean-name">{profile.name} <i/> {profile.job}</span></h1><p className="hero-intro">{profile.introduction}</p><p className="hero-description">{profile.description}</p><div className="actions">{featured&&<Link className="button primary" to={`/projects/${featured.slug}`}>대표 프로젝트 보기 <span>↗</span></Link>}<Link className="text-link" to="/#projects">모든 프로젝트 <span>↓</span></Link></div></div><div className="hero-bottom"><span>UNREAL ENGINE · GAME DESIGN</span><Link to="/#featured">SCROLL TO EXPLORE ↓</Link><span>PORTFOLIO / 01</span></div></section>
{featured&&<section id="featured" className="section featured reveal"><div className="section-heading"><div><p className="eyebrow">01 / FEATURED PROJECT</p><h2>OPERATION 1 프로젝트 소개</h2></div></div><div className="featured-frame"><Link className="featured-media" to={`/projects/${featured.slug}`} aria-label="OPERATION 1 프로젝트 상세 보기">{featured.cover?<MediaView media={featured.cover}/>:<Placeholder title={featured.title}/>}<span className="media-badge"><i/> STEAM RELEASED</span><span className="media-arrow">↗</span></Link><div className="featured-info"><div><p className="eyebrow">{featured.genre}</p><Link to={`/projects/${featured.slug}`}><h3>{featured.title}</h3></Link><p>{featured.description}</p><div className="tags"><span>{featured.engine}</span><span>{featured.platform}</span><span className="release">{featured.status}</span></div></div><div className="featured-action"><Link className="button primary" to={`/projects/${featured.slug}`}>프로젝트 살펴보기 ↗</Link><External url={featured.steam}>Steam에서 보기</External></div></div></div></section>}
<section id="projects" className="section reveal"><div className="section-heading"><div><p className="eyebrow">02 / OTHER PROJECTS</p><h2>이전 게임 프로젝트</h2></div><p>그동안 제작에 참여한 게임 프로젝트와 플레이 영상을 소개합니다.</p></div><ProjectGallery items={others}/></section>
<section id="about" className="about section reveal"><div><p className="eyebrow">03 / ABOUT ME</p><h2>{profile.aboutTitle}</h2><p className="about-copy">{profile.about||profile.description}</p><div className="profile-photos">{profile.photo&&<img className="profile-photo" src={asset(profile.photo)} alt={`${profile.name} 프로필`} loading="lazy"/>}{profile.additionalPhoto&&<img className="profile-photo" src={asset(profile.additionalPhoto)} alt="컴퓨터 앞에서 프로젝트에 참여하는 모습" loading="lazy"/>}</div></div><div className="about-details"><div><small>NAME</small><h3>{profile.name}<span>{profile.englishName}</span></h3></div>{profile.birthDate&&<div><small>DATE OF BIRTH</small><h3>{profile.birthDate}</h3></div>}<div><small>EDUCATION</small><h3>{profile.highSchool}</h3><p>{profile.highSchoolPeriod}</p><h3>{profile.school}</h3><p>{profile.education}</p></div><div><small>TOOLS & EXPERIENCE</small><div className="tags">{profile.skills.map(s=><span key={s}>{s}</span>)}</div></div>{[profile.interests.join(' · '),profile.experience,profile.strengths,profile.lessons].filter(Boolean).map((t,i)=><p key={i}>{t}</p>)}</div></section>
</>;
}







