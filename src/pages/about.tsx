import ImageOfMe from "../assets/images/about/me.jpg"

export default function AboutPage() {
    return (
        <div className="about-page">
            <div className="image-of-me" style={{backgroundImage: `url(${ImageOfMe})`}} />
            <div className="about-content">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
                Est molestiae minima inventore, eum nihil eos enim qui eveniet eius voluptatum, sit dolore repudiandae nesciunt facere delectus id voluptate vel in!
            </div>
        </div>
    )
}