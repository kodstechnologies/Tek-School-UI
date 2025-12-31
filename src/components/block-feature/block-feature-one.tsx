// import { NavLink } from 'react-router-dom';
// internal
import service_data from '../../data/service-data';

// card style one item 
function UpperCardItem({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
	return (
		<div className="card-style-one d-flex w-100 mb-35">
			<div className="icon tran3s rounded-circle d-flex align-items-center justify-content-center">
				<img src={icon} alt="icon" className="lazy-img" />
			</div>
			<div className="text ps-4">
				<h4 className="fw-bold">{title}</h4>
				<p className="pe-xl-4">{subtitle}</p>
			</div>
		</div>
	)
}

const BlockFeatureOne = ({ style_2 = false }: { style_2?: boolean }) => {
	const service_items = service_data.filter(s => s.page === 'home-2')
	return (
		<div className={`block-feature-one position-relative ${style_2 ? 'light-bg-deep mt-150 lg-mt-80 pt-120 lg-pt-60 pb-130 lg-pb-60' : 'pt-75'}`}>
			{!style_2 && <div className="upper-wrapper mb-110 lg-mb-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-4 wow fadeInUp">
							<UpperCardItem icon="/assets/images/icon/industryexp.png" title='Industry Grade Curriculum' subtitle=' Designed to meet real-world tech demands, our curriculum is crafted by experts to align with the latest industry trends.' />
						</div>
						<div className="col-lg-4 wow fadeInUp" data-wow-delay="0.1s">
							<UpperCardItem icon="/assets/images/icon/training.png" title='Industry Experienced Trainers' subtitle=' Our trainers have extensive industry experience, ensuring you gain practical knowledge, industry best practices.' />
						</div>
						<div className="col-lg-4 wow fadeInUp" data-wow-delay="0.2s">
							<UpperCardItem icon="/assets/images/icon/mentorship.png" title='Industry Expert Mentors' subtitle='Our mentors provide personalized support, career insights, and real-world expertise to help you navigate technologies.' />
						</div>
					</div>
				</div>
			</div>}

			<div className="container">
				<div className="position-relative">
					<div className="row">
						<div className="col-md-12">
							<div className="title-one text-center mb-30 sm-mb-10">
								<h2>Practical Learning Approach</h2>
							</div>
						</div>
					</div>
					<div className="row justify-content-center">
						{service_items.map((item, i) => (
							<div key={i} className="col-lg-4 col-md-6 d-flex wow fadeInUp" data-wow-delay={`0.${i + 1}s`}>
								<div className="card-style-two vstack tran3s w-100 mt-30">
									<img src={item.icon} alt="icon" className="lazy-img icon me-auto" />
									<h4 className="fw-bold mt-30 mb-25">{item.title}</h4>
									<p className="mb-20">{item.desc}</p>
								</div>
							</div>
						))}
					</div>

				</div>
			</div>
		</div>
	);
};

export default BlockFeatureOne;