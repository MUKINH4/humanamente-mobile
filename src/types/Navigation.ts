
export type AuthNavigation = {
    Login: undefined;
    Register: undefined;
}

export type RootStackNavigation = {
    Home: undefined;
}

export type AnalysisNavigation = {
    NewAnalysis: undefined;
    TaskScreen: { analysisId: number };
}

export type ProfileNavigation = {
    EditProfile: { username: string, email: string };
}