-- =============================================
-- Backend Template DB 스키마
-- MariaDB 기준
-- =============================================

-- 데이터베이스 생성
CREATE DATABASE IF NOT EXISTS mydb
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_general_ci;

USE mydb;

-- 사용자 테이블
CREATE TABLE IF NOT EXISTS users (
    id         BIGINT       NOT NULL AUTO_INCREMENT COMMENT '사용자 번호 (PK)',
    user_id    VARCHAR(50)  NOT NULL                COMMENT '아이디 (유니크)',
    user_pw    VARCHAR(100) NOT NULL                COMMENT '비밀번호',
    user_name  VARCHAR(50)  NOT NULL                COMMENT '이름',
    user_email VARCHAR(100) NOT NULL                COMMENT '이메일 (유니크)',
    user_role  VARCHAR(20)  NOT NULL DEFAULT 'ROLE_USER' COMMENT '권한',
    created_at DATETIME     DEFAULT NOW()           COMMENT '생성일',
    updated_at DATETIME     DEFAULT NOW()           COMMENT '수정일',
    PRIMARY KEY (id),
    UNIQUE KEY uk_user_id (user_id),
    UNIQUE KEY uk_user_email (user_email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='사용자';
