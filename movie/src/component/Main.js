import React,{useEffect, useState} from 'react';
import axios from 'axios'; //비동기 방식을 위한 함수
// import Api from '../pages/Api';
import MovieDetail from '../pages/MovieDetail';
import '../assets/css/movie.css'


function Main() {
  // 1. 상태관리
  const [isLoading, setIsLoading] = useState(true); //로딩바 변수
  const [movies, setMovies] = useState([]); //json데이터를 담기 위한 변수 

  // 2. 영화 데이터 로딩하기
  // 방법1. 자바스크립트 fetch방식으로 데이터 불러오기
  // const getMovies = async()=>{
  //   //비동기 방식으로 아래 url주소에 영화 데이터를 요청하여 불러옴.
  //   const json = await(
  //     await fetch(
  //       'https://movies-api.accel.li/api/v2/list_movies.json?sort_by=rating'
  //     )
  //   ).json(); //json데이터 형식

  //   // 상태변수에 데이터 배열값 저장하기
  //   setMovies(json.data.movies); 

  //   // 콘솔창에 출력 확인한다.
  //   console.log(json.data.movies);
  // }

  // // 3. 생명주기 함수인 라이프사이클(useEffect)함수로 한번만 데이터를 로딩
  // useEffect(()=>{
  //   getMovies(); //비동기 함수 한번만 호출
  // },[]);


  // 방법2. 리액트 비동기 방식 axios문법으로 데이터 불러오기
  const getMovies = async()=>{
    try{ //데이터 로딩 성공시 실행할 내용
      const{
        data:{
          data:{movies},
        },
      }=await axios.get(
        'https://movies-api.accel.li/api/v2/list_movies.json?sort_by=rating'
      );

      // index.js의 React.StrictMode로 인해서 2번 출력됨
      // (버그 미리 잡기를 위함. 배포시 한번만 출력됨.)
      console.log(movies); //데이터 출력 테스트
      setMovies(movies); //영화 배열 상태에 저장
      setIsLoading(false); //데이터 로딩이 끝나면 로딩화면 안나오게 함.

    }catch(error){ //실패시 실행할 내용
      console.log('영화 데이터 로딩 오류 :', error);
      setIsLoading(false);

    }
  };

  // useEffect함수사용
  useEffect(()=>{
    getMovies();
  },[]); //빈 배열일 경우 함수를 한번만 실행함.

  return (
    <>
      <main className="main_wrap">
        {/* 삼항조건 연산자를 사용하여 isLoading값이 true/false값에 따라 화면 변경하기
          조건식?참인값:거짓인값
        */}
        
        {isLoading?(<div className="loading_bar">
          <img src={`${process.env.PUBLIC_URL}/images/loader.jpg`} alt='로딩중'/>
         
          {/* </div>):'영화데이터 출력' */}
          
          </div>):(
            <section>
              <ul className='movie_List'>
                {movies.map((movie)=>(
                  // <li key={movie.id}>
                  //   <p>영화 id {movie.id}</p>
                  //   <p>영화제목{movie.title}</p>
                  //   <p>출시년도{movie.year}</p>
                  //   <p>영화 장르{movie.genres}</p>
                  //   <p>영화 평점{movie.rating}</p>
                  //   <p>영화 포스터 사진 <img src={movie.large_cover_image} alt='' /></p>
                  //   <p>영화 줄거리{movie.summary}</p>
                  // </li>
                  <MovieDetail
                  key={movie.id}
                  id={movie.id}
                  year={movie.year}
                  title={movie.title}
                  summary={movie.summary}
                  poster={movie.large_cover_image}
                  genres={movie.genres}
                  rating={movie.rating}
                  />
                  ))}
              </ul>
            </section>
          )}
        {/* <Api /> */}
      </main>
    </>
  );
}

export default Main;