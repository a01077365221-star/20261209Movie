import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css';
import Header from './component/Header'; //상단 헤더(좌측 사이드바)
import Main from './component/Main'; //메인화면 
import Footer from './component/Footer'; //하단 푸터 영역
import Intro from './pages/Intro';      //두번째 서브 페이지
import Api from './pages/Api';  //세번째 서브 페이지
import Contact from './pages/Contact'; //네번째 서브 페이지
import MovieDetail from './pages/MovieDetail.js'; //영화 썸네일 이미지 클릭시 상세페이지
// import Detail from './pages/Detail';//보류
import Notfound from './pages/Notfound'; //페이지 없음
import Details from './pages/Details.js'; //선택한 영화상세보기 페이지

function App() {
  return (
    <>
      <BrowserRouter basename="/20261209Movie">
        <div className="layout">
          <Header />
          <div className="content_wrap">
            <Routes>
              <Route path='/' element={<Main />} />
              <Route path='/intro' element={<Intro />} />
              <Route path='/api' element={<Api />} />
              <Route path='/contact' element={<Contact />} />
              <Route path='/movie_detail' element={<MovieDetail />} />

              {/* 추가 */}
              <Route path='/:id' element={<Details />} />

              {/*주소가 맞지 않을 경우 notfound페이지로 이동 */}
              <Route path='*' element={<Notfound />} />
            </Routes>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;