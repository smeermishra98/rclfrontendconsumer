import Header from "../../components/Header";
import Footer from "../../components/Footer";
import React, { useState, useEffect } from "react";
import MoleculerGenomics from "../../components/NRL/Moleculer&Genomics";
import RoutineSpecialized from "../../components/NRL/Routine&Specialized";
import style from "./National-reference-lab.module.css";
import Image from "next/legacy/image";
import Head from "next/head";
import { useRouter } from "next/router";

const qualityRedcliffe = [
  {
    id: 1,
    name: "Daily Internal Quality",
    description: "Control Check as per International Standard (ISO 15189:2012)",
  },
  {
    id: 2,
    name: "Central monitoring",
    description: "of Internal Quality Control through BIO RAD UNITY Software",
  },
  {
    id: 3,
    name: "NABL",
    description: "Compliant Lab & CC from day one",
  },
  {
    id: 4,
    name: "Rigid post- analytical",
    description:
      "Quality protocols followed as per International standard ISO 15189:2012",
  },
  {
    id: 5,
    name: "External Quality",
    description:
      "Control Assurance Program registered with leading EQAS provider i.e. CMC Vellore, AIIMS & BIORAD",
  },
  {
    id: 6,
    name: "Strict Turn Around Time (TAT)",
    description: " ",
  },
  {
    id: 7,
    name: "Stringent pre-analytical",
    description:
      "Quality protocols followed as per International standard ISO 15189:2012, at every step",
  },
];

const coreDoctors = [
  {
    id: 1,
    name: "Prof. Ashok Rattan",
    description: "Chairman Medical Committee & Quality",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/4033a015-723e-4448-b59e-5928415021c9.png",
  },
  {
    id: 2,
    name: "Dr Ajay Narang",
    description: "Medical Director-Redcliffe Imaging",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8b480888-7371-413b-8a4c-e4b05264545d.png",
  },
  {
    id: 3,
    name: "Prof. SS Anand",
    description: "Medical Director",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/bb18d55e-bf00-47f4-a04a-b84337381cca.png",
  },
  {
    id: 4,
    name: "Dr Sohini Sengupta",
    description: "Medical Laboratory Director",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b869e44c-f198-4f63-8c50-7ddc6bb2255b.png",
  },
];

const hods = [
  {
    id: 1,
    name: "Dr Saurabh Garg",
    description: "HOD, Histopathology",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/7010dc83-fa3a-4fdb-86d1-729578d98988.png",
  },
  {
    id: 2,
    name: "Dr. Ashish Fauzdar",
    description: "Head Clinical Genomics",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fdb694c7-9970-46fb-9078-f1984b408b50.png",
  },
  // {
  //   id: 3,
  //   name: "Dr.Sam Balu",
  //   description: "CSO Genomics",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b94ce517-2ff2-41e5-b1c9-e47257a3f2d7.png",
  // },
];

const advisors = [
  // {
  //   id: 1,
  //   name: "Dr.Kanika Singh",
  //   description: "AVP - Clinical Genomics",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6962201f-99a3-430a-a549-9233cc5ac17c.png",
  // },
  // {
  //   id: 2,
  //   name: "Dr.Lekshmi S Nair",
  //   description: "Senior clinical Geneticist",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f5a56023-7e15-4811-9aed-56747db9a4fd.png",
  // },
  // {
  //   id: 3,
  //   name: "Dr.Chander Lulla",
  //   description: "Fetal medicine Consultant - Advisor",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/707cb7b3-49d8-456c-a606-cd6300dea7a4.png",
  // },
  // {
  //   id: 4,
  //   name: "Dr.Chinmayee Ratha",
  //   description: "Fetal Medicine Specialist",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/09014609-30bb-4a8f-94d5-22fff3d7d82e.png",
  // },
];

const counsellors = [
  // {
  //   id: 1,
  //   name: "Vaishnavi Narayan",
  //   description: "Lead Genetic Counselor",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/44227f24-ea6c-4c53-a936-59325cb3aa11.png",
  // },
  {
    id: 2,
    name: "Dr.Dipanajana Datta",
    description: "Sr. Genetic Counselor- Consultant",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/28b85861-8c56-4a6a-adba-89c49dde514a.png",
  },
  // {
  //   id: 3,
  //   name: "Niby Jacob",
  //   description: "Sr. Genetic Counselor- Consultant",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f22a027d-d208-4618-8748-4beebd13e647.png",
  // },
  // {
  //   id: 4,
  //   name: "Ankita",
  //   description: "Sr. Genetic Counselor",
  //   image:
  //     "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b62cdadf-9d43-4a98-be08-411e01d06729.png",
  // },
];

const technologiesicon = [
  {
    id: 1,
    name: "Abbott-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5feef152-afa3-4d82-a9ca-d495c2aaaf22.png",
  },
  {
    id: 2,
    name: "BD-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/eabd8ac9-3929-4df8-b86f-4f505c60ac92.png",
  },
  {
    id: 3,
    name: "Backman-Coulter-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/aee53423-7619-4a9c-ad29-91d27f0830a8.png",
  },
  {
    id: 4,
    name: "bio-rad-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9e8625aa-a016-43bb-88f1-ef4c3b4de582.png",
  },
  {
    id: 5,
    name: "Diasorin-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/0dc4a2f4-2964-4771-a5e1-495ebd55b0ab.png",
  },
  {
    id: 6,
    name: "Himediya-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/24d2ee20-b2ee-4a30-ae7d-ecd1c5f8c2ab.png",
  },
  {
    id: 7,
    name: "Horiba",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/573d46d8-8858-4cbd-b2a4-13cb244dcc4e.png",
  },
  {
    id: 8,
    name: "Illumina-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/329b09e8-25ff-4669-8748-9acb45c49e7c.png",
  },
  {
    id: 9,
    name: "Leica-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a5e77fc1-1536-4914-9bfd-541731ea3544.png",
  },
  {
    id: 10,
    name: "Quiagen-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ad5c79a0-5f1a-4484-952f-8c7c3152c905.png",
  },
  {
    id: 11,
    name: "Roche-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/eb2b415c-9b92-4e9b-9940-ae30facb4781.png",
  },
  {
    id: 12,
    name: "Stago-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/cf02cb5c-7f65-4ab3-9c90-a98f8f26f230.png",
  },
  {
    id: 13,
    name: "Thermo-fisher-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f2e457b2-05a5-4d25-a6e9-08096f1f74d8.png",
  },
  {
    id: 14,
    name: "Transasia-logo",
    image:
      "https://staticcdn.redcliffelabs.com/media/gallary-file/None/4db3549b-2aa0-446d-9703-a04f57353c9c.png",
  },
];

const NRL = () => {
  const [departmentsFilter, setDepartmentFilter] = useState("RS");
  // const handleDepartments = () => {
  //     setDepartmentFilter(!departmentsFilter)
  // }
  const [isMobile, setIsMobile] = useState(false);

  const router = useRouter();

  useEffect(() => {
    window.screen.width < 480 && setIsMobile(true);
  }, []);

  return (
    <>
      <Head>
        <title> Information of Our Labs & Technology- Redcliffe Labs</title>
        <meta
          name="description"
          content="All our labs are equipped with cutting edge technology, experienced doctors, researchers, scientists, skilled technologists and has state-of-the-art equipment from the most reputed equipment manufacturers across the world."
        />
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
      </Head>
      <Header />
      <div className={style.mainContainer}>
        {/*----------------- NRL Part 1 Banner image-------------------- */}
        <div className={style.bannerimg}>
          <span className={style.bannerheading}>Our Labs & Technology</span>
        </div>
        {/*----------------- NRL Part2 Description after banner-------------------- */}
        <div className={style.NRL_Description}>
          <div className={style.D_padding}>
            <div className={style.NRL_Description1}>
              <p>
                Redcliffe Labs is India&apos;s most trusted and fastest-growing
                diagnostics services and precision medicine company focusing on
                preventive health checkup, routine, specialized, reproductive
                health investigations, oncology and rare disease diagnostics.
              </p>
            </div>
            <div className={style.NRL_Description2}>
              <p>
                All our labs are equipped with cutting edge technology,
                experienced doctors, researchers, scientists, skilled
                technologists and has state-of-the-art equipment from the most
                reputed equipment manufacturers across the world. All the Labs
                at Redcliffe are enrolled in external quality assurance programs
                and follow the guidelines of NABL and CAP from day one.
              </p>
            </div>
          </div>
        </div>

        {/*----------------- NRL Part 3 Departments-------------------- */}
        <div className={style.NRL_Departments}>
          <div className={style.NRL_Departments_heading_div}>
            <span className={style.NRL_Departments_heading}>Departments</span>
          </div>
          {isMobile && (
            <div className={style.mobileview}>
              <div className={style.NRL_Departments_mobileview_div}>
                <div
                  className={
                    departmentsFilter === "RS"
                      ? style.inputSelected
                      : style.inputNotSelected
                  }
                  onClick={() => setDepartmentFilter("RS")}
                >
                  <span className={style.NRL_Departments_mobileview}>
                    Routine & Specialized
                  </span>
                </div>
                <div
                  className={
                    departmentsFilter === "RS"
                      ? style.inputNotSelected
                      : style.inputSelected
                  }
                  onClick={() => setDepartmentFilter("MG")}
                >
                  <span className={style.NRL_Departments_mobileview}>
                    Molecular & Genomics
                  </span>
                </div>
              </div>
            </div>
          )}
          <div className={style.NRL_Box}>
            <div className={style.NRL_DepartmentsTowBox}>
              {(!isMobile || departmentsFilter === "RS") && (
                <div className={style.NRL_Departmentsbox1}>
                  <RoutineSpecialized />
                </div>
              )}
              {(!isMobile || departmentsFilter === "MG") && (
                <div className={style.NRL_Departmentsbox1}>
                  <MoleculerGenomics />
                </div>
              )}
            </div>
          </div>
        </div>
        {/*----------------- NRL Part 4 Quality @ Redcliffe Labs-------------------- */}
        <div className={style.NRL_Quality}>
          <div className={style.NRL_Box}>
            <div className={style.NRL_Quality_heading_div}>
              <span className={style.NRL_Quality_heading}>
                Quality @ Redcliffe Labs
              </span>

              <div className={style.NRL_QualityTowBox}>
                <div className={style.NRL_Qualitybox1}>
                  {qualityRedcliffe?.map((item, index) => {
                    return (
                      <div className={style.NRL_Qualitybox1datadiv} key={index}>
                        <div className={style.NRL_box1datadiv1}>
                          <img
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b3cfc51d-dd23-4b50-9447-9c175fb0a8cd.svg"
                            alt=""
                          />
                        </div>
                        <div className={style.NRL_box1datadiv2}>
                          {item.name}
                          <div className={style.NRL_box1datadiv3}>
                            {item.description}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*----------------- NRL Part 5 Our Core Team of Doctors-------------------- */}
        <div className={style.NRL_CoreTeamDr}>
          <div className={style.NRL_Box}>
            <div className={style.NRL_CoreTeamDr_heading_div}>
              <span className={style.NRL_CoreTeamDr_heading}>
                Our Core Team of Doctors
              </span>
            </div>
            <div className={style.NRL_CoreTeamDr_box1_div}>
              {coreDoctors?.map((item, index) => {
                return (
                  <div className={style.NRL_card} key={index}>
                    <div className={style.NRL_cardpart1}>
                      <Image width={115} height={115} src={item.image} alt="" />
                    </div>
                    <div className={style.NRL_cardpart2}>
                      {item.name}
                      <div className={style.NRL_cardpart3}>
                        {item.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {/*----------------- NRL Part 6 Department HODs-------------------- */}
        <div className={style.NRL_Dhods}>
          <div className={style.NRL_Box}>
            <div className={style.NRL_Dhods_heading_div}>
              <span className={style.NRL_Dhods_heading}>Department HODs</span>
            </div>
            <div className={style.NRL_CoreTeamDr_box1_div}>
              {hods?.map((item, index) => {
                return (
                  <div className={style.NRL_card} key={index}>
                    <div className={style.NRL_cardpart1}>
                      <Image width={115} height={115} src={item.image} alt="" />
                    </div>
                    <div className={style.NRL_cardpart2}>
                      {item.name}
                      <div className={style.NRL_cardpart3}>
                        {item.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {/*----------------- NRL Part 7 Clinical Geneticists on Board & Advisors-------------------- */}
        {advisors.length > 0 && (
          <div className={style.NRL_Gbd}>
            <div className={style.NRL_Box}>
              <div className={style.NRL_Gbd_heading_div}>
                <span className={style.NRL_Gbd_heading}>
                  Clinical Geneticists on Board & Advisors
                </span>
              </div>
              <div className={style.NRL_CoreTeamDr_box1_div}>
                {advisors?.map((item, index) => {
                  return (
                    <div className={style.NRL_card} key={index}>
                      <div className={style.NRL_cardpart1}>
                        <Image
                          width={115}
                          height={115}
                          src={item.image}
                          alt=""
                        />
                      </div>
                      <div className={style.NRL_cardpart2}>
                        {item.name}
                        <div className={style.NRL_cardpart3}>
                          {item.description}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {/*----------------- NRL Part 8 Genetics Counsellors-------------------- */}
        <div className={style.NRL_Gc}>
          <div className={style.NRL_Box}>
            <div className={style.NRL_Gc_heading_div}>
              <span className={style.NRL_Gc_heading}>Genetics Counsellors</span>
            </div>
            <div className={style.NRL_CoreTeamDr_box1_div}>
              {counsellors?.map((item, index) => {
                return (
                  <div className={style.NRL_card} key={index}>
                    <div className={style.NRL_cardpart1}>
                      <Image width={115} height={115} src={item.image} alt="" />
                    </div>
                    <div className={style.NRL_cardpart2}>
                      {item.name}
                      <div className={style.NRL_cardpart3}>
                        {item.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {/*----------------- NRL Part 9 Technology Partners-------------------- */}
        <div className={style.NRL_Techpartner}>
          <div className={style.NRL_Box}>
            <div className={style.NRL_Techpartner_heading_div}>
              <span className={style.NRL_Techpartner_heading}>
                Technology Partners
              </span>
            </div>
            <div className={style.logos}>
              {technologiesicon?.map((item, index) => {
                return (
                  <div className={style.logo} key={index}>
                    <img src={item.image} atl="" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NRL;
