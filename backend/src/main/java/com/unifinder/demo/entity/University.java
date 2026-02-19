package com.unifinder.demo.entity;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class University {

    private String slug;          // generated from name
    private String name;          // INSTNM
    private String country;       // always "USA"
    private String city;          // CITY
    private String state;         // STABBR
    private String zip;           // ZIP
    private String type;          // CONTROL: 1=Public, 2=Private, 3=For-Profit
    private Integer tuitionInState;   // TUITIONFEE_IN
    private Integer tuitionOutState;  // TUITIONFEE_OUT
    private Double acceptanceRate;    // ADM_RATE
    private Integer avgSat;           // SAT_AVG
    private Integer avgAct;           // ACTCMMID
    private Integer enrollment;       // UGDS
    private String websiteUrl;        // INSTURL
    private String imageUrl;
    private Integer roomAndBoard;     // ROOMBOARD_ON
    private Integer ranking;          // computed from acceptance rate
    private Double retentionRate;     // RET_FT4
    private Integer avgFacultySalary; // AVGFACSAL
    private Double pctFullTimeFaculty;// PFTFAC
    private Integer medianEarnings;   // MN_EARN_WNE_P10
    private Integer medianDebt;       // DEBT_MDN
    private Double latitude;          // LATITUDE
    private Double longitude;         // LONGITUDE
    private Integer highestDegree;    // HIGHDEG (0-4)
    private String accreditation;     // ACCREDAGENCY
    private String alias;             // ALIAS
}
