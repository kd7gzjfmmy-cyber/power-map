import { useState } from "react";
import Globe from "react-globe.gl";

import countries from "./countries";
import globalnews from "./globalnews";
import countryProfile from "./countryProfile";

import "./App.css";


function App() {


  const [selectedCountry, setSelectedCountry] = useState(null);

  const [selectedNews, setSelectedNews] = useState(null);



  // 초기 화면으로 돌아가기

  const resetMap = () => {

    setSelectedCountry(null);

    setSelectedNews(null);

  };




  // 선택한 국가의 기사

  const countryNews = selectedCountry

    ? globalnews.filter(

        (news) =>

          news.mainCountry === selectedCountry.name

      )

    : [];




  // 선택한 뉴스의 관계 국가

  const relatedCountries = selectedNews

    ? countries.filter(

        (country) =>

          selectedNews.countries.includes(country.name)

      )

    : [];





  return (

    <div className="space">


<Globe

  globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"

  backgroundColor="rgba(0,0,0,0)"

  width={700}

  height={700}


  onGlobeClick={() => {

    resetMap();

  }}


  pointsData={selectedNews ? relatedCountries : countries}


  pointLat="lat"

  pointLng="lng"

  pointLabel="name"


  pointRadius={0.6}


  pointColor={(country)=>{

    if(
      selectedCountry &&
      selectedCountry.name === country.name
    ){

      return "yellow";

    }

    return "red";

  }}



  onPointClick={async (country)=>{

  setSelectedCountry(country);

  try {

    const response = await fetch(
      `http://localhost:5050/api/news?country=${encodeURIComponent(country)}`
    );


    const data = await response.json();


    setSelectedNews(data.news[0]);


  } catch (error) {

    console.error("뉴스 불러오기 실패:", error);

    setSelectedNews(null);

  }

}}




  arcsData={selectedNews ? selectedNews.relations : []}


  arcStartLat={(d)=>

    countries.find(
      c=>c.name===d.from
    )?.lat

  }


  arcStartLng={(d)=>

    countries.find(
      c=>c.name===d.from
    )?.lng

  }


  arcEndLat={(d)=>

    countries.find(
      c=>c.name===d.to
    )?.lat

  }


  arcEndLng={(d)=>

    countries.find(
      c=>c.name===d.to
    )?.lng

  }

arcColor={(d)=>{

  if(
    d.type.includes("갈등") ||
    d.type.includes("긴장")
  )
    return "red";


  if(
    d.type.includes("경쟁")
  )
    return "purple";


  if(
    d.type.includes("협력") ||
    d.type.includes("전략")
  )
    return "cyan";


  if(
    d.type.includes("경제") ||
    d.type.includes("무역")
  )
    return "green";


  return "yellow";

}}
   


  arcStroke={1.5}

  arcDashLength={0.4}

  arcDashGap={0.2}

  arcDashAnimateTime={1500}

  arcLabel="type"

/>




      {/* 국가 설명창 */}


      {

        selectedCountry && (


          <div className="country-profile">


            <h2>

              {selectedCountry.name}

            </h2>




            {


              countryProfile

              .filter(

                (profile)=>

                  profile.country === selectedCountry.name

              )

              .map((profile)=>(


                <div key={profile.country}>


                  <p>

                    {profile.description}

                  </p>



                  <p>

                    영향력 : {profile.total}

                  </p>


                </div>


              ))


            }


          </div>


        )

      }







      {/* 오른쪽 뉴스 목록 */}



      <div className="news-panel">


        <h2>

          GLOBAL NEWS

        </h2>




        {

          selectedCountry ?



          (


            countryNews.length > 0 ?



            (


              countryNews.map((news)=>(


                <div


                  className="news-card"


                  key={news.id}



                  onClick={()=>{


                    setSelectedNews(news);


                  }}



                >



                  <h3>

                    {news.title}

                  </h3>



                  <p>

                    {news.summary}

                  </p>



                </div>


              ))


            )



            :



            (

              <p>

                준비된 국제 뉴스가 없습니다.

              </p>

            )



          )



          :



          (

            <p>

              국가를 선택하세요.

            </p>


          )

        }



      </div>









      {/* 선택한 뉴스 상세 설명 */}



      {


        selectedNews && (



          <div className="selected-news">



            <h2>

              {selectedNews.title}

            </h2>




            <p>

              {selectedNews.summary}

            </p>





            <h3>

              관계 국가

            </h3>





            {


              selectedNews.countries.map((country)=>(


                <p key={country}>

                  🌐 {country}

                </p>



              ))


            }




          </div>


        )


      }



<div className="relation-legend">


  <div className="legend-item">

    <span className="legend-color conflict"></span>

    <span>
      갈등
    </span>

  </div>



  <div className="legend-item">

    <span className="legend-color competition"></span>

    <span>
      경쟁
    </span>

  </div>




  <div className="legend-item">

    <span className="legend-color cooperation"></span>

    <span>
      협력
    </span>

  </div>





  <div className="legend-item">

    <span className="legend-color economy"></span>

    <span>
      경제 관계
    </span>

  </div>





  <div className="legend-item">

    <span className="legend-color relation"></span>

    <span>
      전략 관계
    </span>

  </div>


</div>


    </div>


  );


}



export default App;
