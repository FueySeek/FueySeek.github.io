const I18N={
en:{
headerTitle:"Exam System",userSectionLabel:"User",userRoleStudent:"Candidate",userRoleAdmin:"Admin",adminSectionLabel:"Admin",settingsLabel:"Settings",themeLabel:"Theme",themeDark:"Dark",themeLight:"Light",languageLabel:"Language",
importTitle:"Exam System",importDesc:"Import a data file or create a new one to get started.",importBtn:"Import",adminImportBar:"Import Exam",importChoiceTitle:"Import Exam",importChoiceDesc:"Choose local file or online URL.",importLocal:"Use Local Import",importLink:"Enter Exam URL",importLinkTitle:"Online Exam URL",importLinkDesc:"Enter a data file URL and validate it.",newDataBtn:"Create New",reImportBtn:"Import New File",
importSuccess:"Import successful",importFail:"Import failed",exportSuccess:"Export successful",exportZip:"Export ZIP Package",allowMediaReplay:"Allow replay",qListTitle:"Question List",qGroupLabel:"Group",qScoreLabel:"Score",qRequiredLabel:"Required",save:"Save",autoPlay:"Autoplay",playLimitLabel:"Play limit for this item (0 = unlimited)",uploadedFile:"Uploaded file",mediaReplayLimitLabel:"Max playbacks per media",mediaReplayExceeded:"Playback limit reached",mediaNoDownload:"Downloading is disabled",exportModeTitle:"Choose export format",exportModeZip:"ZIP package (recommended)",exportModeData:"Data file (.js)",exportLocalMediaHint:"Local media included: ZIP is required",exportEncrypt:"Encrypt package",exportPassword:"Package password",exportPasswordHint:"Derived from admin name, admin password, subject and title",importPasswordTitle:"Package password",importPasswordHint:"Enter the package password",passwordWrong:"Wrong password",optionVideoTitle:"Option Video",optionVideoHint:"Paste a video URL or upload a file for this option.",optionVideoLabel:"Video URL",removeOptionVideo:"Remove Video",addOptionVideo:"Add video to this option",videoAdded:"Video added",exportFail:"Export failed",imageExported:"Result image exported",imageExportFail:"Failed to export image",studentExported:"Your result has been exported",studentExportFail:"Failed to export result",
clearDataBtn:"Clear",clearDataConfirmTitle:"Clear all data?",clearDataConfirm:"This will delete all imported questions, candidates and settings, and cannot be undone. Continue?",clearDataDone:"Data cleared",cannotClearInExam:"Cannot clear data during the exam",cannotSwitchDuringExam:"Cannot switch user during the exam",
statQuestionsLabel:"Questions",statUsersLabel:"Candidates",statScoreLabel:"Total Score",statDurationLabel:"Duration",
actQuestionsTitle:"Questions",actQuestionsDesc:"Manage question bank",actUsersTitle:"Candidates",actUsersDesc:"Manage candidate accounts",actSettingsTitle:"Settings",actSettingsDesc:"Exam configuration",actExportTitle:"Export",actExportDesc:"Save configuration file",
userWelcomeTitle:"Ready for the exam?",userWelcomeDesc:"Enter your name and UID / verify code to begin.",startQuiz:"Start Exam",guestQuiz:"Try Without Login",submit:"Submit",back:"Back",exportImage:"Export Image",exportStudent:"Export My Result",loginNewAccount:"Login with New Account",continueWithAccount:"Continue with This Account",backToHome:"Back to Home",
progress:"{0} / {1}",progressCorrect:"{0} / {1} correct",adminPasswordPrompt:"Enter admin password",adminPasswordWrong:"Wrong password",
setQuestions:"Question Management",setUsers:"Candidate Management",adminSettings:"Admin Settings",changePassword:"Change Password",addQuestion:"Add Question",addUser:"Add Candidate",
noQuestions:"No questions",noUsers:"No candidates",delete:"Delete",selectAll:"Select All",deselectAll:"Deselect All",deleteSelected:"Delete Selected",selectedCount:"{0} selected",
complete:"Complete",cancel:"Cancel",back_btn:"Back",next:"Next",confirm:"Confirm",close:"Close",
questionDeleted:"Question deleted",userDeleted:"Candidate deleted",deleteSuccess:"Deleted successfully",deleteSelectedSuccess:"Deleted {0} item(s)",
step1:"Step 1 · Question",step2:"Step 2 · Options",step3:"Step 3 · Correct Answer",step3Fill:"Step 3 · Blank Answers",questionText:"Question Text",questionType:"Question Type",singleChoice:"Single Choice",multipleChoice:"Multiple Choice",judgeQuestion:"True/False",fillQuestion:"Fill in the Blank",trueLabel:"✓",falseLabel:"✗",addImage:"Add Image",addVideo:"Add Video",videoHint:"Paste a video URL or relative path",uploadFile:"Upload File",addAudio:"Add Audio",toggleImage:"Include Image",toggleVideo:"Include Video",toggleAudio:"Include Audio",audioHint:"Paste audio URL (mp3 / wav / ogg)",questionImageHint:"Paste image URL or SVG code",optionCount:"Number of options",correctOption:"Correct Option",correctOptions:"Correct Options (multiple)",optionPlaceholder:"Option {0}",addOptionImage:"Add image to this option",imageAdded:"Image added",optionImageTitle:"Option Image",optionImageHint:"Paste an image URL or an SVG code block for this option.",optionImageLabel:"Image URL or SVG",optionAudioTitle:"Option Audio",optionAudioHint:"Paste an audio URL or upload a file for this option.",optionAudioLabel:"Audio URL",removeOptionAudio:"Remove Audio",addOptionAudio:"Add audio to this option",audioAdded:"Audio added",playOptionAudio:"Play",removeOptionImage:"Remove Image",
titleRequired:"Question text is required",optionRequired:"Option {0} is required",questionAdded:"Question added",deleteConfirm:"Are you sure you want to delete this?",deleteSelectedConfirm:"Delete {0} selected item(s)?",
userName:"Name",gender:"Gender",male:"Male",female:"Female",other:"Other",userAdded:"Candidate added",nameRequired:"Name is required",enterName:"Enter your name",enterCred:"Enter UID or verify code",loginCredLabel:"UID / Verify Code",invalidCred:"Invalid UID or verify code",userNotRegistered:"This name is not registered",uid:"UID",verifyCode:"Verify Code",noVerifyCode:"No verify code",
adminName:"Admin Name",oldPassword:"Old Password",newPassword:"New Password",confirmPassword:"Confirm Password",oldPasswordWrong:"Old password is incorrect",passwordMismatch:"Passwords do not match",passwordTooShort:"Password must be at least 4 characters",
examStartMode:"Exam Start Time",startModeUnlimited:"Unlimited",startModeNow:"Immediately",startModeCustom:"Custom time",examDuration:"Exam Duration",examDurationUnlimited:"Unlimited",minutes:"min",totalScore:"Total Score",examQuestionCount:"Total Question Cap",examQuestionCountHint:"0 = no cap",uidLength:"UID Length",uidLength9:"9 digits (no verify code)",uidLength18:"18 digits (no verify code)",uidLength32:"32 digits (with verify code)",
allowGuest:"Allow guest access",disableCustom:"Disable custom settings",requireAll:"Require all answers",showAnswer:"Show answers after submit",randomQuestions:"Randomize within each section",randomOptions:"Randomize option order",enableAudio:"Enable Audio Exam",allowStudentExport:"Allow candidate to export result",
subject:"Subject",subjectPlaceholder:"e.g., Chinese, Mathematics, English",
noticeTitle:"Candidate Notice",noticePlaceholder:"Enter notice text for candidates",noticePreset:"Load Preset",
noticePresetDefault:"1. Please enter the exam room on time.\n2. No cheating of any kind.\n3. Mobile phones and other electronic devices must be turned off and placed in designated areas.\n4. Keep quiet during the exam.\n5. Do not take screenshots, photos, or recordings during the exam.\n6. Submit your answers before the time is up.\n7. For online exams: ensure a stable internet connection before starting.\n8. For online exams: do not switch windows or applications.\n9. For online exams: the exam duration is strictly enforced.\n10. If you encounter technical issues, contact the invigilator immediately.",
audioTestText:"Custom Audio Test Text",audioTestTextHint:"Leave empty to use the default per-language content",audioTestContent:"This is an apple. I like apples. Apples are good for our health.",
adminSettingsSaved:"Admin settings saved",passwordChanged:"Password changed",timeUp:"Time is up",scoreLabel:"Score",yourAnswer:"Your answer: {0}",correctAnswer:"Correct: {0}",notAnswered:"Not answered",mustAnswerAll:"Please answer all questions",
warningRightClick:"Right click is disabled",warningDevtools:"Developer tools are disabled",warningSource:"Viewing source is disabled",
switchUserConfirm:"Switch to User?",switchUserConfirmMsg:"You will lose admin privileges until you log in again.",switchUserOk:"Switch",switchUserCancel:"Stay",
cancelConfirm:"This action will not save any changes. Only clicking Complete will save. Continue?",cancelConfirmTitle:"Discard changes?",
exitQuiz:"Exit Exam",exitQuizConfirm:"Exit the exam? Progress will not be saved.",
examNotStarted:"Exam has not started yet",examEnded:"This exam has ended. Please wait for the next session.",examEndedTitle:"Exam Session Ended",examEndedDesc:"The scheduled exam time for this exam data has already ended. You cannot start a new exam with this file. Please import a new exam file to continue.",importNewExam:"Import New Exam",examReady:"Exam is ready",waitingExamDesc:"Waiting for exam start time",cancelWaiting:"Cancel",
startExam:"Start Exam",loginName:"Name",
fullscreenTitle:"Fullscreen Required",fullscreenDesc:"Press F11 to enter fullscreen, or click the button below. You will be logged out in {0} seconds if not in fullscreen.",enterFullscreen:"Enter Fullscreen",cancelFullscreen:"Cancel",fullscreenTimeout:"You did not enter fullscreen in time",fullscreenExitWarning:"Please stay in fullscreen during the exam",
noData:"Please import data first",disabledByAdmin:"This setting is managed by admin",uidDuplicate:"UID conflict, please try again",
basicSettings:"Basic",examSettings:"Exam Configuration",uidSettings:"UID Configuration",noticeSettings:"Candidate Notice",audioSettings:"Audio Test",featureSettings:"Features",
adminNameHint:"Displayed in the admin panel",passwordHint:"At least 4 characters",totalScoreInvalid:"Total score must be greater than 0",
uidVerifyWarn:"Verify code regenerated for some candidates",uidChangedWarn:"UID format changed, all candidate UIDs have been regenerated",uidChangedConfirm:"Changing UID length will regenerate all candidate UIDs and verify codes. Continue?",
candidateInfoTitle:"Candidate Information",candidateInfoDesc:"Please verify your information before starting the exam.",audioTestTitle:"Audio Test",audioTestDesc:"Please play the audio and confirm you can hear it clearly.",audioTestPlay:"Play Audio",audioStop:"Stop",audioTestConfirm:"I can hear clearly",startAfterConfirm:"Start Exam",noticeTitleDisplay:"Candidate Notice",noticeConfirm:"I have read the notice",
examSubject:"Subject",examTime:"Exam Time",examDurationLabel:"Duration",newDataCreated:"New data table created",noQuestionsWarning:"Please add questions before starting the exam",unknown:"Unknown",continueBtn:"Continue",playbackNotSupported:"Your browser does not support audio playback",noPermission:"You do not have permission to perform this action",
guestName:"Guest",examTimeEnded:"This exam has ended. Please wait for the next session.",examNotStartedYet:"The exam has not started yet. Please wait.",timeRemaining:"Time remaining",
dirtyBadge:"Unsaved changes",unsavedWarning:"You have unsaved changes.",unsavedConfirmTitle:"Unsaved Changes",unsavedConfirmDesc:"You have unsaved changes. Are you sure you want to continue? Your changes will be lost.",unsavedOk:"Continue Anyway",unsavedCancel:"Cancel",
exportPrompt:"Export Data",exportPromptDesc:"Please export your data to keep it.",
fillAnswer:"Your Answer",fillAnswerHint:"The correct answer (whitespace trimmed, case-insensitive)",fillPlaceholder:"Type your answer...",fillTitlePlaceholder:"e.g. The capital of China is _____.",fillAnswerRequired:"Answer is required",allTypes:"All",
examTitleLabel:"Exam Title",examSubtitleLabel:"Exam Subtitle",examTitlePlaceholder:"e.g., 2024 Spring Final Exam",examSubtitlePlaceholder:"e.g., Computer Science · Grade 12",
explanationLabel:"Explanation",toggleExplanation:"Include Explanation",explanationPlaceholder:"Explain the correct answer here...",
examInfoContinue:"Continue",showAnswerDisabled:"Answer details are hidden by the administrator",
addBlankBtn:"Add blank",blankHint:"{0} blank(s) added. Use _____ to mark each blank.",blankHintEmpty:"Use _____ in the question text, or click + to insert a blank.",blankAnswerLabel:"Blank {0}",blankAnswerHint:"Enter the correct answer for this blank",blankAnswerRequired:"Answer for blank {0} is required",blankRequired:"Please add at least one blank in the question text",
dragToReorder:"Drag to reorder",
typeTabsHint:"Drag question type tabs to change their order. Exams will present questions grouped by this order.",
typeOrderHint:"Question order in the exam will follow the current tab order.",
typeQuotasSection:"Type Quotas",quotaSingle:"Single Choice Count",quotaMultiple:"Multiple Choice Count",quotaJudge:"True/False Count",quotaFill:"Fill-in Count",quotaHint:"0 = use all questions of this type",
readingQuestion:"Reading",shortAnswer:"Short Answer",essayQuestion:"Essay",
subjectivePlaceholder:"Type your answer here...",subjectiveAnswer:"Your answer: {0}",subjectiveNotGraded:"Not auto-graded. This answer will be reviewed manually.",subjectivePending:"{0} subjective question(s) are excluded from the score",subjectiveNoAnswer:"This question type is not auto-graded. No correct answer is required.",subjectiveTitleHint:"Enter the passage or question. Line breaks are preserved.",charCount:"{0} characters",
step3Subjective:"Step 3 · Confirm",
quotaReading:"Reading Count",quotaShort:"Short Answer Count",quotaEssay:"Essay Count",
audioDictation:"Listening dictation",audioDictationHint:"Require candidates to type the audio text before continuing",audioTranscriptLabel:"Type what you heard",audioTranscriptPlaceholder:"Type the audio text here...",audioCheckBtn:"Check",audioCheckCorrect:"Correct. You can continue.",audioCheckWrong:"Not quite. Listen again and try again.",audioDictationRequired:"Please type the audio text correctly to continue.",audioPlaying:"Playing...",subjectiveAnswerLabel:"Your Answer",
playAudioText:"Play Listening Text",audioTextLabel:"Listening Text (browser read-aloud)",audioTextHint:"Enter the listening text. It will be read aloud by browser speech synthesis; no audio link is required.",fullscreenExitLogout:"You exited fullscreen. The exam has been ended.",
archiveBtn:"Archive",archiveTitle:"Candidate Archive",archiveDesc:"Search saved candidate records on this device.",archiveSearch:"Search name, UID or exam",archiveEmpty:"No records",archiveClear:"Clear Archive",archiveClearConfirm:"Delete all saved archive records?",archiveDetail:"Record Detail",archiveSelectedOptions:"Selected options: {0}",
cloudBtn:"Cloud Exam",cloudTitle:"Load Cloud Exam",cloudDesc:"Enter the URL of an exam data file. The site must allow cross-origin script loading.",cloudUrl:"Exam Data URL",cloudCustomUrl:"Custom Cloud Exam URL",cloudLoad:"Load",cloudUrlRequired:"Please enter a URL",cloudLoading:"Loading cloud exam...",cloudLoaded:"Cloud exam loaded",cloudLoadFail:"Failed to load cloud exam",cloudPrivate404:"HTTP 404: file not found, or the repository is private and needs a GitHub Token with access.",cloudSample:"Sample",cloudDisabled:"Cloud exam is disabled in settings",cloudSettings:"Cloud and GitHub",
enableCloud:"Enable cloud exam",enableGithub:"Enable GitHub storage",githubToken:"GitHub Token",githubTokenOptional:"Optional, required for private repositories",getToken:"Get Token",githubOwner:"Owner",githubRepo:"Repository",githubBranch:"Branch",githubPath:"Save Path",githubAllowRetake:"Allow candidates to retake after upload",githubCreatePages:"Create Grader and Log Pages",githubNotConfigured:"GitHub is not configured",githubDisabledHint:"Upload, grading, logs and cloud save are disabled until GitHub is configured.",clearLocalData:"Clear Local Data",clearLocalTitle:"Clear Local Data",clearLocalDesc:"Remove saved keys, archive, logs and local settings from this browser?",clearLocalDone:"Local data cleared",githubCreating:"Creating GitHub pages...",githubPagesCreated:"Grader and log pages created",githubFail:"GitHub operation failed",githubLocalFallback:"GitHub write failed; local grader and log pages were generated",githubUpload:"Upload to GitHub",githubUploading:"Uploading to GitHub...",githubUploaded:"Uploaded to GitHub",retakeNotAllowed:"Retake is not allowed for this candidate",
logBtn:"Log",logTitle:"Candidate Log",logDesc:"Write your notes for this cloud exam. It is saved on this device and can be uploaded to GitHub.",logPlaceholder:"Write your log here...",logSave:"Save Log",logSaved:"Log saved",logUpload:"Upload Log",logUploaded:"Log uploaded",
aiTitle:"AI Question Generator",aiDesc:"Call an OpenAI-compatible chat completions API. The key is saved only in this browser.",aiApiUrl:"API URL",aiApiKey:"API Key",aiModel:"Model",aiCount:"Question Count",aiType:"Question Type",aiDifficulty:"Difficulty",aiEasy:"Easy",aiMedium:"Medium",aiHard:"Hard",aiTopic:"Topic or Source Material",aiTopicHint:"Enter the subject, knowledge points, or source text",aiGenerate:"Generate",aiGenerating:"Generating...",aiGenerated:"Generated {0} question(s)",aiGenerateFail:"AI generation failed",aiNoContent:"AI returned empty content",aiWriting:"AI is writing...",aiAutoAdd:"Add to question bank automatically",aiNoQuestions:"AI returned no usable questions",aiRawTitle:"Raw AI Response",aiCopyRaw:"Copy Raw Response",aiSelectAll:"Select All",aiSelectNone:"Select None",aiSelectedCount:"{0} selected",aiNoneSelected:"Please select at least one question",aiQuestionPreview:"Preview ({0})",aiAddQuestions:"Add {0} Question(s)",aiAdded:"AI questions added",aiNeedConfig:"Please enter the API URL and key",aiTopicRequired:"Please enter a topic",
openGrader:"Open Grader",gradeTitle:"Grading",gradeDesc:"Open the built-in grading window",aiProvider:"Provider",aiCustomProvider:"Custom",aiCustomUrl:"Custom API URL",aiCustomUrlHint:"Shown for the selected provider; editable only for Custom.",aiReasoning:"Thinking mode",aiOff:"Off",aiLow:"Low",aiHigh:"High",aiMax:"Max",aiFetchModels:"Fetch Models",aiFetching:"Fetching...",aiModelsLoaded:"Loaded {0} models",aiFetchFail:"Failed to fetch models",aiFile:"Reference File",aiFileHint:"Optional: upload a .txt, .md, .csv, .json or .html file",aiCustomModel:"Custom Model",aiCustomModelHint:"Enter the exact model ID",aiChooseFile:"Choose Reference File",aiWebSearch:"Web Search",examStartHint:"If set, timing starts from this time; entry after the end time is blocked.",startTimeRequired:"Please set a custom start time",
edit:"Edit",editQuestion:"Edit Question",questionUpdated:"Question updated",editUser:"Edit Candidate",userUpdated:"Candidate updated",uidRequired:"UID is required",invalidFile:"Unsupported file type",filterAll:"All",searchPlaceholder:"Search questions...",questionNo:"Question {0}",
completed:"Completed",notCompleted:"Not completed",inProgress:"In progress",correct:"Correct",incorrect:"Incorrect",
uploadArchive:"Upload Archive",uploadAllArchives:"Upload All Archives",archiveUploading:"Uploading archive...",archiveUploaded:"Archive uploaded",archiveUploadFailed:"Archive upload failed",archiveUploadHint:"Upload this record to the configured GitHub repository.",
graderTitle:"Grading Center",graderStudents:"Students",graderLogs:"Logs",graderRefresh:"Refresh",graderEmpty:"No student records",graderSelect:"Select a student to review answers",graderObjective:"Objective",graderSubjective:"Subjective",graderComment:"Comment",graderSaveGrade:"Save Grade",graderGradeSaved:"Grade saved",graderExport:"Export Grades",graderLoading:"Loading...",graderLoadFail:"Failed to load records",graderLogEmpty:"No logs",graderUploadAll:"Upload All",graderArchiveMissing:"No archive file",graderNoDetails:"No answer details",graderSavedLocal:"Saved locally",graderTotal:"Total",graderOpenHint:"Open the built-in grading window",graderClose:"Close",graderMinimize:"Minimize",graderScore:"Score",graderUploadOne:"Upload",graderStatusDone:"Completed",graderStatusPending:"Not completed",graderStatusActive:"In progress"
},
zh:{
headerTitle:"考试系统",userSectionLabel:"用户",userRoleStudent:"考生",userRoleAdmin:"管理员",adminSectionLabel:"管理",settingsLabel:"设置",themeLabel:"主题",themeDark:"深色",themeLight:"浅色",languageLabel:"语言",
importTitle:"考试系统",importDesc:"导入数据文件或新建数据表开始使用。",importBtn:"导入",adminImportBar:"导入试卷",importChoiceTitle:"导入试卷",importChoiceDesc:"选择本地文件或在线地址。",importLocal:"使用本地导入",importLink:"填写试卷链接",importLinkTitle:"在线试卷地址",importLinkDesc:"输入试卷数据文件地址并校验。",newDataBtn:"新建数据表",reImportBtn:"重新导入",
importSuccess:"导入成功",importFail:"导入失败",exportSuccess:"导出成功",exportZip:"导出 ZIP 包",allowMediaReplay:"允许重复播放",qListTitle:"题目列表",qGroupLabel:"分组",qScoreLabel:"分值",qRequiredLabel:"必答",save:"保存",autoPlay:"自动播放",playLimitLabel:"本项播放次数（0 表示不限）",uploadedFile:"已上传文件",mediaReplayLimitLabel:"每个音视频最多播放次数",mediaReplayExceeded:"已达播放次数上限",mediaNoDownload:"已禁止下载",exportModeTitle:"选择导出方式",exportModeZip:"ZIP 压缩包（推荐）",exportModeData:"数据文件（.js）",exportLocalMediaHint:"包含本地音视频，只能导出 ZIP",exportEncrypt:"加密压缩包",exportPassword:"压缩包密码",exportPasswordHint:"由管理员名称、管理员密码、科目和标题计算得出",importPasswordTitle:"压缩包密码",importPasswordHint:"请输入压缩包密码",passwordWrong:"密码错误",optionVideoTitle:"选项视频",optionVideoHint:"粘贴视频链接，或直接上传本地视频文件。",optionVideoLabel:"视频链接",removeOptionVideo:"移除视频",addOptionVideo:"为该选项添加视频",videoAdded:"已添加视频",exportFail:"导出失败",imageExported:"成绩图片已导出",imageExportFail:"成绩图片导出失败",studentExported:"成绩已导出",studentExportFail:"成绩导出失败",
clearDataBtn:"清空",clearDataConfirmTitle:"清空所有数据？",clearDataConfirm:"此操作将删除所有已导入的题目、考生和设置，且无法撤销。是否继续？",clearDataDone:"数据已清空",cannotClearInExam:"考试进行中无法清空数据",cannotSwitchDuringExam:"考试进行中无法切换用户",
statQuestionsLabel:"题目",statUsersLabel:"考生",statScoreLabel:"总分",statDurationLabel:"时长",
actQuestionsTitle:"题目",actQuestionsDesc:"管理题库",actUsersTitle:"考生",actUsersDesc:"管理考生账号",actSettingsTitle:"设置",actSettingsDesc:"考试配置",actExportTitle:"导出",actExportDesc:"保存配置文件",
userWelcomeTitle:"准备好考试了吗？",userWelcomeDesc:"输入姓名和 UID / 验证码即可开始。",startQuiz:"开始考试",guestQuiz:"免登录体验",submit:"提交",back:"返回",exportImage:"导出图片",exportStudent:"导出我的成绩",loginNewAccount:"使用新账户登录",continueWithAccount:"继续使用该账户",backToHome:"返回主页",
progress:"{0} / {1}",progressCorrect:"答对 {0} / {1} 题",adminPasswordPrompt:"请输入管理员密码",adminPasswordWrong:"密码错误",
setQuestions:"试卷管理",setUsers:"考生管理",adminSettings:"管理员设置",changePassword:"修改密码",addQuestion:"添加题目",addUser:"添加考生",
noQuestions:"暂无题目",noUsers:"暂无考生",delete:"删除",selectAll:"全选",deselectAll:"全不选",deleteSelected:"删除选中",selectedCount:"已选 {0} 项",
complete:"完成",cancel:"取消",back_btn:"上一步",next:"下一步",confirm:"确定",close:"关闭",
questionDeleted:"题目已删除",userDeleted:"考生已删除",deleteSuccess:"删除成功",deleteSelectedSuccess:"已删除 {0} 项",
step1:"第 1 步 · 题目信息",step2:"第 2 步 · 选项内容",step3:"第 3 步 · 正确答案",step3Fill:"第 3 步 · 每个空的答案",questionText:"题目内容",questionType:"题目类型",singleChoice:"单选题",multipleChoice:"多选题",judgeQuestion:"判断题",fillQuestion:"填空题",trueLabel:"✓",falseLabel:"✗",addImage:"添加图片",addVideo:"添加视频",videoHint:"粘贴视频链接或相对·径",uploadFile:"上传文件",addAudio:"添加音频",toggleImage:"包含图片",toggleVideo:"包含视频",toggleAudio:"包含音频",audioHint:"粘贴音频 URL（mp3 / wav / ogg）",questionImageHint:"粘贴图片 URL 或 SVG 代码",optionCount:"选项数量",correctOption:"正确选项",correctOptions:"正确选项（可多选）",optionPlaceholder:"选项 {0}",addOptionImage:"给这个选项添加图片",imageAdded:"已添加图片",optionImageTitle:"选项图片",optionImageHint:"粘贴图片链接，或直接粘贴 SVG 代码。",optionImageLabel:"图片链接或 SVG",optionAudioTitle:"选项音频",optionAudioHint:"粘贴音频链接，或直接上传本地音频文件。",optionAudioLabel:"音频链接",removeOptionAudio:"移除音频",addOptionAudio:"为该选项添加音频",audioAdded:"已添加音频",playOptionAudio:"播放",removeOptionImage:"移除图片",
titleRequired:"题目内容不能为空",optionRequired:"选项 {0} 不能为空",questionAdded:"题目已添加",deleteConfirm:"确定要删除此项吗？",deleteSelectedConfirm:"确定要删除选中的 {0} 项吗？",
userName:"姓名",gender:"性别",male:"男",female:"女",other:"其他",userAdded:"考生已添加",nameRequired:"姓名不能为空",enterName:"请输入你的姓名",enterCred:"请输入 UID 或验证码",loginCredLabel:"UID / 验证码",invalidCred:"UID 或验证码错误",userNotRegistered:"该姓名未注册",uid:"UID",verifyCode:"验证码",noVerifyCode:"无需验证码",
adminName:"管理员名称",oldPassword:"旧密码",newPassword:"新密码",confirmPassword:"确认密码",oldPasswordWrong:"旧密码不正确",passwordMismatch:"两次密码不一致",passwordTooShort:"密码至少 4 位",
examStartMode:"考试开始时间",startModeUnlimited:"不限制",startModeNow:"立即开始",startModeCustom:"自定义时间",examDuration:"考试时长",examDurationUnlimited:"不限时",minutes:"分钟",totalScore:"总分",examQuestionCount:"总题数上限",examQuestionCountHint:"0 = 不限制",uidLength:"UID 长度",uidLength9:"9 位（无需验证码）",uidLength18:"18 位（无需验证码）",uidLength32:"32 位（需验证码）",
allowGuest:"允许体验操作",disableCustom:"禁用自定义设置",requireAll:"要求完成答题",showAnswer:"结束后显示错题与正确选项",randomQuestions:"每个大题内随机",randomOptions:"选项随机",enableAudio:"启用音频考试",allowStudentExport:"允许考生导出成绩",
subject:"科目",subjectPlaceholder:"例如：语文、数学、英语",
noticeTitle:"考生须知",noticePlaceholder:"输入考生须知内容",noticePreset:"加载预设",
noticePresetDefault:"1. 请准时进入考场。\n2. 禁止任何形式的作弊。\n3. 手机等电子设备必须关闭并放置在指定区域。\n4. 考试期间保持安静。\n5. 考试期间禁止截屏、拍照、录屏等行为。\n6. 请在规定时间内提交答案。\n7. 线上考试：请在开始前确保网络连接稳定。\n8. 线上考试：考试期间不得切换窗口或应用程序。\n9. 线上考试：考试时长严格执行。\n10. 如遇技术问题，请立即联系监考人员。",
audioTestText:"自定义音频测试内容",audioTestTextHint:"留空则使用对应语言的默认内容",audioTestContent:"生活就像海洋，只有意志坚强的人，才能到达彼岸。",
adminSettingsSaved:"管理员设置已保存",passwordChanged:"密码已修改",timeUp:"时间到",scoreLabel:"得分",yourAnswer:"你的答案：{0}",correctAnswer:"正确答案：{0}",notAnswered:"未作答",mustAnswerAll:"请完成所有题目",
warningRightClick:"右键已被禁用",warningDevtools:"开发者工具已被禁用",warningSource:"查看源代码已被禁用",
switchUserConfirm:"切换到用户？",switchUserConfirmMsg:"切换后将失去管理员权限，需要重新输入密码才能切回。",switchUserOk:"切换",switchUserCancel:"留在当前",
cancelConfirm:"该操作不会保存任何更改，只有点击「完成」才会保存。是否继续？",cancelConfirmTitle:"放弃修改？",
exitQuiz:"退出考试",exitQuizConfirm:"确定要退出考试吗？答题进度将不会保存。",
examNotStarted:"考试尚未开始",examEnded:"本场考试已结束，请等待下一场考试。",examEndedTitle:"本场考试已结束",examEndedDesc:"该试卷的考试时间已结束，无法使用此文件开始新的考试。请导入新的试卷文件以继续使用。",importNewExam:"导入新试卷",examReady:"试卷已准备完成",waitingExamDesc:"正在等待考试时间开始",cancelWaiting:"取消",
startExam:"开始考试",loginName:"姓名",
fullscreenTitle:"需要全屏模式",fullscreenDesc:"请按 F11 进入全屏，或点击下方按钮。若 {0} 秒内未进入全屏将自动退出登录。",enterFullscreen:"进入全屏",cancelFullscreen:"取消",fullscreenTimeout:"未在规定时间内进入全屏",fullscreenExitWarning:"考试期间请保持全屏",
noData:"请先导入数据",disabledByAdmin:"此项设置由管理员控制",uidDuplicate:"UID 冲突，请重试",
basicSettings:"基本信息",examSettings:"考试配置",uidSettings:"UID 配置",noticeSettings:"考生须知",audioSettings:"音频测试",featureSettings:"功能",
adminNameHint:"显示在管理面板中",passwordHint:"至少 4 位",totalScoreInvalid:"总分必须大于 0",
uidVerifyWarn:"部分考生的验证码已重新生成",uidChangedWarn:"UID 格式已更改，所有考生的 UID 已重新生成",uidChangedConfirm:"更改 UID 长度将重新生成所有考生的 UID 和验证码。是否继续？",
candidateInfoTitle:"考生信息",candidateInfoDesc:"请在开始考试前核对您的信息。",audioTestTitle:"音频测试",audioTestDesc:"请播放音频并确认能清晰听到。",audioTestPlay:"播放音频",audioStop:"停止",audioTestConfirm:"我能听清",startAfterConfirm:"开始考试",noticeTitleDisplay:"考生须知",noticeConfirm:"我已阅读考生须知",
examSubject:"科目",examTime:"考试时间",examDurationLabel:"时长",newDataCreated:"新数据表已创建",noQuestionsWarning:"请先添加题目再开始考试",unknown:"未知",continueBtn:"继续",playbackNotSupported:"您的浏览器不支持音频播放",noPermission:"您没有权限执行此操作",
guestName:"体验用户",examTimeEnded:"本场考试已结束，请等待下一场考试。",examNotStartedYet:"考试尚未开始，请稍候。",timeRemaining:"剩余时间",
dirtyBadge:"未保存",unsavedWarning:"您有未保存的更改。",unsavedConfirmTitle:"未保存的更改",unsavedConfirmDesc:"您有未保存的更改，确定要继续吗？更改将丢失。",unsavedOk:"仍要继续",unsavedCancel:"取消",
exportPrompt:"导出数据",exportPromptDesc:"请导出数据以保存。",
fillAnswer:"你的答案",fillAnswerHint:"正确答案（忽略首尾空白和大小写）",fillPlaceholder:"请输入答案...",fillTitlePlaceholder:"例如：中国的首都是 _____。",fillAnswerRequired:"答案不能为空",allTypes:"全部",
examTitleLabel:"试卷主标题",examSubtitleLabel:"试卷副标题",examTitlePlaceholder:"例如：2024 春季期末考试",examSubtitlePlaceholder:"例如：计算机科学 · 高三",
explanationLabel:"题目解析",toggleExplanation:"包含解析",explanationPlaceholder:"在此处填写题目解析...",
examInfoContinue:"开始",showAnswerDisabled:"答案详情已由管理员隐藏",
addBlankBtn:"添加空",blankHint:"已添加 {0} 个空，请使用 _____ 标出每个空的位置。",blankHintEmpty:"请在题目内容中使用 _____ 标出填空位置，或点击 + 插入一个空。",blankAnswerLabel:"空 {0}",blankAnswerHint:"请输入这个空的正确答案",blankAnswerRequired:"第 {0} 个空的答案不能为空",blankRequired:"请使用 _____ 标出至少一个空",
dragToReorder:"拖动排序",
typeTabsHint:"拖动题型标签可调整大题出场顺序，考试将按此顺序出题。",
typeOrderHint:"考试题目将按当前标签顺序分组呈现。",
typeQuotasSection:"题型配额",quotaSingle:"单选题数",quotaMultiple:"多选题数",quotaJudge:"判断题数",quotaFill:"填空题数",quotaHint:"0 = 该类型全部出题",
readingQuestion:"阅读题",shortAnswer:"自答题",essayQuestion:"作文题",
subjectivePlaceholder:"请在此作答...",subjectiveAnswer:"你的答案：{0}",subjectiveNotGraded:"本题不自动评分，答案将提交人工审阅。",subjectivePending:"{0} 道主观题不计入分数",subjectiveNoAnswer:"此类题目不自动评分，无需设置正确答案。",subjectiveTitleHint:"请输入阅读材料或题目内容，支持换行。",charCount:"{0} 字",
step3Subjective:"第 3 步 · 确认",
quotaReading:"阅读题数",quotaShort:"自答题数",quotaEssay:"作文题数",
audioDictation:"听力听写",audioDictationHint:"要求考生在继续前输入音频文本",audioTranscriptLabel:"请输入你听到的内容",audioTranscriptPlaceholder:"在此输入音频文本...",audioCheckBtn:"核对",audioCheckCorrect:"正确，可以继续。",audioCheckWrong:"不太对，请重新播放后再试一次。",audioDictationRequired:"请输入正确的音频文本后继续。",audioPlaying:"播放中...",subjectiveAnswerLabel:"你的答案",
playAudioText:"播放听力文本",audioTextLabel:"听力文本（浏览器朗读）",audioTextHint:"输入要朗读的听力文本，播放时由浏览器语音合成朗读，无需音频链接。",fullscreenExitLogout:"您已退出全屏，考试已结束。",
archiveBtn:"档案查询",archiveTitle:"考生档案查询",archiveDesc:"查询本机保存的考生考试记录。",archiveSearch:"搜索姓名、UID 或试卷",archiveEmpty:"暂无档案",archiveClear:"清空档案",archiveClearConfirm:"确定删除全部本机档案记录吗？",archiveDetail:"档案详情",archiveSelectedOptions:"当时选项：{0}",
cloudBtn:"在线试卷",cloudTitle:"加载在线试卷",cloudDesc:"输入考试数据文件的网址，目标站点需要允许跨域脚本加载。",cloudUrl:"试卷数据网址",cloudCustomUrl:"自定义云端试卷地址",cloudLoad:"加载",cloudUrlRequired:"请输入网址",cloudLoading:"正在加载在线试卷...",cloudLoaded:"在线试卷已加载",cloudLoadFail:"在线试卷加载失败",cloudPrivate404:"HTTP 404：文件不存在，或仓库为私有，需要配置有访问权限的 GitHub Token。",cloudSample:"示例",cloudDisabled:"设置中未启用在线试卷",cloudSettings:"云端与 GitHub",
enableCloud:"启用在线试卷",enableGithub:"启用 GitHub 云存档",githubToken:"GitHub 令牌",githubTokenOptional:"可选，私有仓库需要填写",getToken:"获取令牌",githubOwner:"仓库所有者",githubRepo:"仓库名称",githubBranch:"分支",githubPath:"保存目录",githubAllowRetake:"允许考生上传后再次答题",githubCreatePages:"创建批改器与日志页面",githubNotConfigured:"GitHub 尚未配置",githubDisabledHint:"未配置 GitHub 时，上传、批改、日志和云保存功能将不可用。",clearLocalData:"清除本机数据",clearLocalTitle:"清除本机数据",clearLocalDesc:"确定删除本机保存的密钥、档案、日志和本地设置吗？",clearLocalDone:"本机数据已清除",githubCreating:"正在创建 GitHub 页面...",githubPagesCreated:"批改器和日志页面已创建",githubFail:"GitHub 操作失败",githubLocalFallback:"GitHub 写入失败，已生成到本地下载",githubUpload:"上传到 GitHub",githubUploading:"正在上传到 GitHub...",githubUploaded:"已上传到 GitHub",retakeNotAllowed:"该考生不允许再次答题",
logBtn:"日志",logTitle:"考生日志",logDesc:"记录本次云试卷的笔记，会保存在本机，也可上传到 GitHub。",logPlaceholder:"在此写下你的日志...",logSave:"保存日志",logSaved:"日志已保存",logUpload:"上传日志",logUploaded:"日志已上传",
aiTitle:"AI 出题",aiDesc:"调用兼容 OpenAI 的 chat completions 接口，密钥只保存在本浏览器。",aiApiUrl:"API 地址",aiApiKey:"API 密钥",aiModel:"模型",aiCount:"题目数量",aiType:"题目类型",aiDifficulty:"难度",aiEasy:"简单",aiMedium:"中等",aiHard:"困难",aiTopic:"主题或素材",aiTopicHint:"输入学科、知识点或原文素材",aiGenerate:"开始出题",aiGenerating:"正在生成...",aiGenerated:"已生成 {0} 道题",aiGenerateFail:"AI 出题失败",aiNoContent:"AI 返回内容为空",aiWriting:"AI 正在生成...",aiAutoAdd:"生成后自动加入题库",aiNoQuestions:"AI 没有返回可用题目",aiRawTitle:"AI 原始返回",aiCopyRaw:"复制原始返回",aiSelectAll:"全选",aiSelectNone:"全不选",aiSelectedCount:"已选 {0} 道",aiNoneSelected:"请至少选择一道题",aiQuestionPreview:"题目预览（{0}）",aiAddQuestions:"添加 {0} 道题",aiAdded:"AI 题目已添加",aiNeedConfig:"请填写 API 地址和密钥",aiTopicRequired:"请填写主题",
openGrader:"打开批改器",gradeTitle:"批改",gradeDesc:"打开内置批改悬浮窗",aiProvider:"服务商",aiCustomProvider:"自定义",aiCustomUrl:"自定义 API 地址",aiCustomUrlHint:"显示当前服务商地址，仅自定义时可编辑。",aiReasoning:"思考模式",aiOff:"关闭",aiLow:"低",aiHigh:"高",aiMax:"最高",aiFetchModels:"拉取模型",aiFetching:"拉取中...",aiModelsLoaded:"已加载 {0} 个模型",aiFetchFail:"拉取模型失败",aiFile:"参考文件",aiFileHint:"可选：上传 .txt、.md、.csv、.json 或 .html 文件",aiCustomModel:"自定义模型",aiCustomModelHint:"输入指定的模型 ID",aiChooseFile:"选择参考文件",aiWebSearch:"联网搜索",examStartHint:"设置后从该时间开始计时；超过结束时间将无法进入。",startTimeRequired:"请设置自定义开始时间"
,edit:"编辑",editQuestion:"编辑题目",questionUpdated:"题目已更新",editUser:"编辑考生",userUpdated:"考生已更新",uidRequired:"考生 UID 不能为空",invalidFile:"不支持的文件类型",filterAll:"全部",searchPlaceholder:"搜索题目...",questionNo:"第 {0} 题",completed:"已完成",notCompleted:"未完成",inProgress:"正在完成",correct:"正确",incorrect:"错误",uploadArchive:"上传档案",uploadAllArchives:"上传全部档案",archiveUploading:"正在上传档案...",archiveUploaded:"档案已上传",archiveUploadFailed:"档案上传失败",archiveUploadHint:"将这条记录上传到已配置的 GitHub 仓库。",graderTitle:"批改中心",graderStudents:"考生",graderLogs:"日志",graderRefresh:"刷新",graderEmpty:"暂无考生记录",graderSelect:"选择一名考生查看作答",graderObjective:"客观题",graderSubjective:"主观题",graderComment:"评语",graderSaveGrade:"保存批改",graderGradeSaved:"批改已保存",graderExport:"导出批改结果",graderLoading:"正在加载...",graderLoadFail:"记录加载失败",graderLogEmpty:"暂无日志",graderUploadAll:"全部上传",graderArchiveMissing:"没有档案文件",graderNoDetails:"暂无作答详情",graderSavedLocal:"已保存到本机",graderTotal:"总分",graderOpenHint:"打开内置批改悬浮窗",graderClose:"关闭",graderMinimize:"最小化",graderScore:"得分",graderUploadOne:"上传",graderStatusDone:"已完成",graderStatusPending:"未完成",graderStatusActive:"正在完成"}
};

const UID_LENGTH_OPTIONS=[9,18,32];
const VERIFY_LENGTH=9;
const FULLSCREEN_TIMEOUT=30;
const SUPPORTED_LANGS=["en","zh"];
const AUDIO_CONFIRMED_KEY="audioConfirmedUsers";
const ARCHIVE_KEY="examArchiveRecords";
const AI_CONFIG_KEY="examAIConfig";
const CLOUD_URL_KEY="examCloudUrl";
const GH_UPLOAD_KEY="examGithubUploaded";
const QUESTION_TYPES=["single","multiple","judge","fill","short"];
const SUBJECTIVE_TYPES=["short"];

const DEFAULT_SETTINGS={allowGuest:false,disableCustom:false,theme:"dark",language:"en",examStartTime:"",examDuration:60,totalScore:100,examQuestionCount:0,uidLength:18,requireAll:false,showAnswer:false,randomQuestions:false,randomOptions:false,enableAudio:false,enableCloud:false,cloudUrl:"",enableGithub:false,githubToken:"",githubOwner:"",githubRepo:"",githubBranch:"main",githubPath:"exam-system",githubAllowRetake:true,allowStudentExport:false,subject:"",noticeText:"",audioTestText:"",examTitle:"",examSubtitle:"",typeOrder:["single","multiple","judge","fill","short"],typeQuotas:{single:0,multiple:0,judge:0,fill:0,short:0}};

const state={
  currentLang:"en",
  currentTheme:"dark",
  currentUser:"user",
  modalClosable:true,
  dirty:false,
  qFilter:"all",remoteUrl:"",sessionKey:"",aiPreview:[],aiRaw:"",aiSelected:new Set(),aiFilter:"all",aiSearch:"",
  dragSrcId:null,
  dragSrcType:null,
  appData:{
    admin:{name:"Administrator",password:"password"},
    settings:Object.assign({},DEFAULT_SETTINGS),
    questions:[],
    users:[]
  },
  quiz:{
    active:false,
    currentIndex:0,
    answers:[],
    questions:[],
    timerInterval:null,
    waitInterval:null,
    currentUserInfo:null,
    pendingAdvance:null,
    lastResult:null,
    audioConfirmedUsers:new Set()
  },
  wizard:{step:1,type:"single",image:"",audio:"",audioText:"",video:"",title:"",optionCount:4,options:["","","",""],optionImages:["","","",""],optionAudios:["","","",""],optionVideos:["","","",""],optionAudioAuto:[false,false,false,false],optionAudioLimit:[0,0,0,0],optionVideoAuto:[false,false,false,false],optionVideoLimit:[0,0,0,0],audioAuto:false,audioLimit:0,videoAuto:false,videoLimit:0,correct:[0],includeImage:false,includeAudio:false,includeVideo:false,includeExplanation:false,explanation:"",blankAnswers:[]},
  selection:{questions:new Set(),users:new Set()},
  grader:{open:false,tab:"students",loading:false,records:[],selectedKey:"",logs:[]},
  fullscreen:{interval:null,countdown:0,active:false,entered:false,logoutOnExit:false,watch:null,loggingOut:false,onSuccess:null},
  lastWarn:0,
  toastTimer:null
};

const $=(id)=>document.getElementById(id);
let speechToken=0;
let currentUtterance=null;

function esc(s){
  if(s===null||s===undefined)return "";
  let str=String(s);
  str=str.split("&").join("&amp;");
  str=str.split("<").join("&lt;");
  str=str.split(">").join("&gt;");
  str=str.split('"').join("&quot;");
  str=str.split("'").join("&#39;");
  return str;
}

function isSubjectiveType(type){return SUBJECTIVE_TYPES.indexOf(type)>=0;}

function typeLabel(type){
  if(type==="single")return t("singleChoice");
  if(type==="multiple")return t("multipleChoice");
  if(type==="judge")return t("judgeQuestion");
  if(type==="fill")return t("fillQuestion");
  if(type==="reading"||type==="short"||type==="essay")return t("shortAnswer");
  return t("singleChoice");
}

function normalizeFillTitle(text){
  let value=String(text||"");
  value=value.replace(/_{3,}/g,"_____").replace(/空\s*\d+/g,"_____");
  if(!/_{3,}/.test(value))value=value.trim()+" _____";
  return value;
}
function countBlanks(text){
  if(!text)return 0;
  const matches=String(text).match(/_{3,}|空\s*\d+/g);
  return matches?matches.length:0;
}

function normalizeTypeOrder(order){
  const valid=Array.isArray(order)?order.filter((x)=>QUESTION_TYPES.indexOf(x)>=0):[];
  QUESTION_TYPES.forEach((tp)=>{if(valid.indexOf(tp)<0)valid.push(tp);});
  return valid;
}

function getTypeOrder(){return normalizeTypeOrder(state.appData.settings.typeOrder);}

function makeTransparentDragCanvas(){
  try{
    const c=document.createElement("canvas");
    c.width=1;
    c.height=1;
    return c;
  }catch(e){return null;}
}

const TRANSPARENT_DRAG_CANVAS=makeTransparentDragCanvas();

function loadAudioConfirmedUsers(){return new Set();}
function saveAudioConfirmedUsers(){}
function markDirty(){state.dirty=true;refreshDirtyBadge();}
function markClean(){state.dirty=false;refreshDirtyBadge();}
function refreshDirtyBadge(){const b=$("dirtyBadge");if(!b)return;b.style.display=state.dirty?"inline-flex":"none";const span=$("dirtyText");if(span)span.textContent=t("dirtyBadge");}
function normalizeLang(code){return SUPPORTED_LANGS.indexOf(code)>=0?code:"en";}
function t(key,...args){const dict=I18N[state.currentLang]||I18N.en;let str=dict[key]||I18N.en[key]||key;args.forEach((arg,i)=>{str=str.split("{"+i+"}").join(String(arg));});return str;}
function showToast(msg,type){const el=$("toast");el.textContent=msg;el.classList.remove("warn","success");if(type==="warn")el.classList.add("warn");else if(type==="success")el.classList.add("success");el.classList.add("show");clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.remove("show"),2200);}
function warnThrottled(msg){const now=Date.now();if(now-state.lastWarn<1500)return;state.lastWarn=now;showToast(msg,"warn");}
function applyTheme(){document.body.classList.toggle("light",state.currentTheme==="light");}
function formatLocalDateTime(date){const pad=(n)=>String(n).padStart(2,"0");return date.getFullYear()+"-"+pad(date.getMonth()+1)+"-"+pad(date.getDate())+"T"+pad(date.getHours())+":"+pad(date.getMinutes());}
function normalizeDateTime(s){if(!s)return "";if(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s))return s.slice(0,16);const d=new Date(s);if(isNaN(d))return "";return formatLocalDateTime(d);}
function setCustomSelect(id,value){const el=$(id);if(!el)return;el.dataset.value=value;const label=el.querySelector(".custom-select-label");const opt=el.querySelector('.custom-select-option[data-value="'+value+'"]');if(label&&opt){if(el.classList.contains("rich-select"))label.innerHTML=opt.innerHTML;else label.textContent=opt.textContent;}el.querySelectorAll(".custom-select-option").forEach((o)=>{o.classList.toggle("selected",o.dataset.value===value);});}
function refreshThemeLabels(){const el=$("themeSelect");if(!el)return;const opts=el.querySelectorAll(".custom-select-option");if(opts[0])opts[0].textContent=t("themeDark");if(opts[1])opts[1].textContent=t("themeLight");setCustomSelect("themeSelect",state.currentTheme);}
function initCustomSelects(){
  document.querySelectorAll(".custom-select").forEach((sel)=>{
    if(sel.id==="qJump"||sel.classList.contains("q-jump-select"))return;
    const btn=sel.querySelector(".custom-select-btn");
    if(btn){
      btn.onclick=(e)=>{
        e.stopPropagation();
        document.querySelectorAll(".custom-select").forEach((s)=>{if(s!==sel)s.classList.remove("open");});
        sel.classList.toggle("open");
      };
    }
    sel.querySelectorAll(".custom-select-option").forEach((opt)=>{
      opt.onclick=(e)=>{
        e.stopPropagation();
        sel.classList.remove("open");
        const val=opt.dataset.value;
        setCustomSelect(sel.id,val);
        if(sel.id==="themeSelect"){
          if(state.currentUser!=="admin"&&state.appData.settings.disableCustom){setCustomSelect("themeSelect",state.currentTheme);showToast(t("disabledByAdmin"),"warn");return;}
          state.currentTheme=val;state.appData.settings.theme=val;applyTheme();markDirty();
        }else if(sel.id==="languageSelect"){
          if(state.currentUser!=="admin"&&state.appData.settings.disableCustom){setCustomSelect("languageSelect",state.currentLang);showToast(t("disabledByAdmin"),"warn");return;}
          state.currentLang=normalizeLang(val);state.appData.settings.language=state.currentLang;applyLang();
        }
        if(typeof sel.onSelect==="function")sel.onSelect(val);
      };
    });
  });
  if(!document.body.dataset.customSelectDoc){
    document.body.dataset.customSelectDoc="1";
    document.addEventListener("click",()=>{document.querySelectorAll(".custom-select").forEach((s)=>s.classList.remove("open"));});
  }
}
function setSelectOptions(id,items,selected){
  const el=$(id);if(!el)return;
  const menu=el.querySelector(".custom-select-menu");if(!menu)return;
  menu.innerHTML=items.map((item)=>'<div class="custom-select-option" data-value="'+esc(item.value)+'">'+esc(item.label)+'</div>').join("");
  const value=selected&&items.some((item)=>item.value===selected)?selected:(items[0]?items[0].value:"");
  setCustomSelect(id,value);
  initCustomSelects();
  if(typeof el.onSelect==="function"&&value)el.onSelect(value);
}

function applyLang(){
  state.currentLang=normalizeLang(state.currentLang);
  document.documentElement.lang=state.currentLang==="zh"?"zh-CN":"en";
  const adminNameEl=$("adminNameDisplay");
  if(adminNameEl)adminNameEl.textContent=state.appData.admin.name||"Administrator";
  document.title=t("headerTitle");
  const map={headerTitle:"headerTitle",userSectionLabel:"userSectionLabel",userNameDisplay:"userSectionLabel",userRoleDisplay:"userRoleStudent",adminRoleDisplay:"userRoleAdmin",adminSectionLabel:"adminSectionLabel",settingsLabel:"settingsLabel",themeLabel:"themeLabel",languageLabel:"languageLabel",importTitle:"importTitle",importDesc:"importDesc",importBtnLabel:"importBtn",btnNewData:"newDataBtn",btnReImport:"reImportBtn",btnAdminImport:"importBtn",btnClearData:"clearDataBtn",statQuestionsLabel:"statQuestionsLabel",statUsersLabel:"statUsersLabel",statScoreLabel:"statScoreLabel",statDurationLabel:"statDurationLabel",actQuestionsTitle:"actQuestionsTitle",actQuestionsDesc:"actQuestionsDesc",actUsersTitle:"actUsersTitle",actUsersDesc:"actUsersDesc",actSettingsTitle:"actSettingsTitle",actSettingsDesc:"actSettingsDesc",actExportTitle:"actExportTitle",actExportDesc:"actExportDesc",userWelcomeTitle:"userWelcomeTitle",userWelcomeDesc:"userWelcomeDesc",btnStartQuiz:"startQuiz",btnGuestQuiz:"guestQuiz",btnSubmit:"submit",btnExitQuiz:"exitQuiz",waitingTitle:"examReady",waitingDesc:"waitingExamDesc",btnCancelWaiting:"cancelWaiting",fullscreenTitle:"fullscreenTitle",btnEnterFullscreen:"enterFullscreen",btnCancelFullscreen:"cancelFullscreen",btnArchiveUser:"archiveBtn",actArchiveTitle:"archiveTitle",actArchiveDesc:"archiveDesc",actAITitle:"aiTitle",actAIDesc:"aiDesc",actCloudTitle:"cloudBtn",actCloudDesc:"cloudDesc",btnCloudImport:"cloudBtn",btnCloudUser:"cloudBtn",btnLog:"logBtn",btnQList:"qListTitle",actGradeTitle:"gradeTitle",actGradeDesc:"gradeDesc",adminImportBarText:"adminImportBar"};
  Object.entries(map).forEach(([id,key])=>{const el=$(id);if(el)el.textContent=t(key);});
  refreshThemeLabels();
  setCustomSelect("languageSelect",state.currentLang);
  updateRoleUI();
  updateStats();
  refreshDirtyBadge();
  if(state.quiz.active)updateQuizUI();
  if(state.grader&&state.grader.open)renderGraderWindow();
}
function toNum(v,def){const n=parseInt(v);return isNaN(n)?def:n;}
function updateStats(){$("statQuestions").textContent=state.appData.questions.length;$("statUsers").textContent=state.appData.users.length;$("statScore").textContent=state.appData.settings.totalScore;const dur=state.appData.settings.examDuration;$("statDuration").textContent=dur>0?dur+" "+t("minutes"):t("examDurationUnlimited");}
function updateRoleUI(){const isAdmin=state.currentUser==="admin";$("userCard").classList.toggle("active",!isAdmin);$("adminCard").classList.toggle("active",isAdmin);const canCustom=isAdmin||!state.appData.settings.disableCustom;$("themeSelect").classList.toggle("disabled",!canCustom);$("languageSelect").classList.toggle("disabled",!canCustom);$("adminActions").style.display=isAdmin?"flex":"none";const newBtn=$("btnNewData");if(newBtn)newBtn.style.display=isAdmin?"inline-flex":"none";const reImportBtn=$("btnReImport");if(reImportBtn)reImportBtn.style.display=isAdmin?"none":"inline-flex";if(!state.quiz.active&&!$("resultArea").classList.contains("active")){if(isAdmin){$("adminView").style.display="flex";$("userView").style.display="none";$("quizArea").classList.remove("active");}else{$("adminView").style.display="none";$("userView").style.display="flex";$("quizArea").classList.remove("active");}}const guestBtn=$("btnGuestQuiz");if(guestBtn)guestBtn.style.display=(state.appData.settings.allowGuest&&!isAdmin)?"inline-flex":"none";refreshArchiveUI();refreshCloudUI();const logBtn=$("btnLog");if(logBtn)logBtn.style.display=(state.appData.settings.enableCloud||state.appData.settings.enableGithub)?"inline-flex":"none";const gradeBtn=$("actGrade");if(gradeBtn)gradeBtn.style.display="";}
function openModal(html,closable){state.modalClosable=closable!==false;$("modalContent").innerHTML=html;$("modalOverlay").classList.add("open");}
function closeModal(){stopAllMedia();state.modalClosable=true;$("modalOverlay").classList.remove("open");$("modalContent").classList.remove("settings-modal");$("modalContent").innerHTML="";}
function confirmDialog(title,message,okText,cancelText,onOk){
  const overlay=$("confirmOverlay");
  const content=$("confirmContent");
  content.innerHTML='<h2>'+esc(title)+'</h2><p style="font-size:14px;color:var(--text-2);line-height:1.6">'+esc(message)+'</p><div class="modal-actions"><button class="btn btn-secondary" id="cfCancel">'+esc(cancelText)+'</button><button class="btn btn-primary" id="cfOk">'+esc(okText)+'</button></div>';
  overlay.classList.add("open");
  $("cfCancel").onclick=()=>{overlay.classList.remove("open");};
  $("cfOk").onclick=()=>{overlay.classList.remove("open");onOk();};
}
function passwordPrompt(onSuccess){openModal('<h2>'+t("adminPasswordPrompt")+'</h2><div class="form-group"><input id="pwdInput" type="password" autocomplete="current-password"></div><div class="modal-actions"><button class="btn btn-secondary" id="pwdCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="pwdOk">'+t("confirm")+'</button></div>',false);const input=$("pwdInput");setTimeout(()=>input.focus(),50);const check=()=>{if(input.value===state.appData.admin.password){closeModal();onSuccess();}else{showToast(t("adminPasswordWrong"),"warn");input.value="";input.focus();}};$("pwdOk").onclick=check;$("pwdCancel").onclick=closeModal;input.addEventListener("keydown",(e)=>{if(e.key==="Enter")check();});}
function generateUID(seq,gender,length){const g=gender==="male"?"1":gender==="female"?"2":"0";if(length===9){const seqStr3=String(seq).padStart(3,"0");return seqStr3+g+String(Math.floor(Math.random()*100000)).padStart(5,"0");}const seqStr=String(seq).padStart(4,"0");const ts=String(Date.now()).padStart(13,"0");if(length===18)return seqStr+g+ts;let random="";for(let i=0;i<5;i++)random+=Math.floor(Math.random()*10);const base=seqStr+g+ts+random;let h=0;for(let i=0;i<base.length;i++)h=(h*31+base.charCodeAt(i))>>>0;const check=String(h).padStart(VERIFY_LENGTH,"0").slice(-VERIFY_LENGTH);return base+check;}
function needsVerifyCode(uid){return uid&&uid.length===32;}
function generateVerifyCode(uid){let h=0;for(let i=0;i<uid.length;i++)h=(h*33+uid.charCodeAt(i))>>>0;return String(h).padStart(VERIFY_LENGTH,"0").slice(-VERIFY_LENGTH);}
function shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}return arr;}
function newId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)+Math.random().toString(36).slice(2,4);}

function normalizeQuestion(q){
  let type=q.type;
  if(type==="reading"||type==="essay")type="short";
  if(QUESTION_TYPES.indexOf(type)<0){
    type=Array.isArray(q.correct)?"multiple":"single";
  }
  let correct;
  if(isSubjectiveType(type)){
    correct=null;
  }else if(type==="fill"){
    if(Array.isArray(q.correct)){
      correct=q.correct.map((x)=>String(x==null?"":x).trim());
    }else{
      correct=[String(q.correct==null?"":q.correct).trim()];
    }
    if(correct.length===0)correct=[""];
  }else if(type==="multiple"){
    const arr=Array.isArray(q.correct)?q.correct:[q.correct];
    correct=arr.map(Number).filter((n)=>!isNaN(n)).sort((a,b)=>a-b);
    if(correct.length===0)correct=[0];
  }else{
    const n=Number(q.correct);
    correct=isNaN(n)?0:n;
  }
  let title=type==="fill"?normalizeFillTitle(q.title):(q.title||"");
  if(type==="fill"){
    const blanks=countBlanks(title);
    while(correct.length<blanks)correct.push("");
    if(correct.length>blanks)correct=correct.slice(0,blanks);
  }
  return {_id:q._id||newId(),title:title,image:q.image||"",audio:q.audio||"",audioText:q.audioText||"",video:q.video||"",options:Array.isArray(q.options)?q.options.slice():[],optionImages:Array.isArray(q.optionImages)?q.optionImages.map((x)=>String(x||"")):[],optionAudios:Array.isArray(q.optionAudios)?q.optionAudios.map((x)=>String(x||"")):[],optionVideos:Array.isArray(q.optionVideos)?q.optionVideos.map((x)=>String(x||"")):[],title_en:q.title_en||"",group:q.group||"",score:Math.max(0,Number(q.score)||0),required:q.required===true,options_en:Array.isArray(q.options_en)?q.options_en.slice():[],explanation_en:q.explanation_en||"",audioAuto:q.audioAuto===true,audioLimit:Math.max(0,Number(q.audioLimit)||0),videoAuto:q.videoAuto===true,videoLimit:Math.max(0,Number(q.videoLimit)||0),optionAudioAuto:Array.isArray(q.optionAudioAuto)?q.optionAudioAuto.map((x)=>x===true):[],optionAudioLimit:Array.isArray(q.optionAudioLimit)?q.optionAudioLimit.map((x)=>Math.max(0,Number(x)||0)):[],optionVideoAuto:Array.isArray(q.optionVideoAuto)?q.optionVideoAuto.map((x)=>x===true):[],optionVideoLimit:Array.isArray(q.optionVideoLimit)?q.optionVideoLimit.map((x)=>Math.max(0,Number(x)||0)):[],type,correct,explanation:q.explanation||""};
}

function getQuestions(){return state.appData.questions;}
function getUsers(){return state.appData.users;}
function getExamStartTime(){const s=state.appData.settings.examStartTime;if(!s)return null;const time=new Date(s).getTime();return isNaN(time)?null:time;}
function getExamEndTime(){const start=getExamStartTime();if(start===null)return null;const dur=state.appData.settings.examDuration;if(!dur||dur<=0)return null;return start+dur*60*1000;}
function checkExamTimeWindow(){const startTime=getExamStartTime();if(startTime===null)return{ok:true};const endTime=getExamEndTime();const now=Date.now();if(now<startTime)return{ok:false,reason:"notStarted",startTime};if(endTime!==null&&now>endTime)return{ok:false,reason:"ended",endTime};return{ok:true};}
function verifyImportedUsers(users){let regenCount=0;users.forEach((u)=>{if(needsVerifyCode(u.uid)){const expected=generateVerifyCode(u.uid);if(!u.verifyCode||u.verifyCode!==expected){u.verifyCode=expected;regenCount++;}}});return regenCount;}

function isAnswerCorrect(userAns,correct,type){
  if(isSubjectiveType(type))return false;
  if(type==="fill"){
    const cArr=Array.isArray(correct)?correct:[String(correct==null?"":correct)];
    const uArr=Array.isArray(userAns)?userAns:[String(userAns==null?"":userAns)];
    if(uArr.length!==cArr.length)return false;
    for(let i=0;i<cArr.length;i++){
      const c=String(cArr[i]==null?"":cArr[i]).trim().toLowerCase();
      const u=String(uArr[i]==null?"":uArr[i]).trim().toLowerCase();
      if(c.length===0)return false;
      if(u!==c)return false;
    }
    return true;
  }
  if(type==="multiple"){
    const cArr=Array.isArray(correct)?correct:[correct];
    if(!Array.isArray(userAns))return false;
    if(userAns.length!==cArr.length)return false;
    const s=[...userAns].map(Number).sort((a,b)=>a-b);
    const c=[...cArr].map(Number).sort((a,b)=>a-b);
    for(let i=0;i<s.length;i++){if(s[i]!==c[i])return false;}
    return true;
  }
  if(userAns===null||userAns===undefined)return false;
  return Number(userAns)===Number(correct);
}

function formatAnswer(correct,type){
  if(isSubjectiveType(type))return String(correct==null?"":correct);
  if(type==="fill"){
    const arr=Array.isArray(correct)?correct:[correct];
    return arr.map((a)=>'"'+String(a==null?"":a)+'"').join(", ");
  }
  if(type==="judge"){
    if(correct===null||correct===undefined)return "-";
    return Number(correct)===0?t("trueLabel"):t("falseLabel");
  }
  if(Array.isArray(correct))return correct.map((i)=>String.fromCharCode(65+Number(i))).join(", ");
  return String.fromCharCode(65+Number(correct));
}

function exportData(){try{const data={admin:{name:state.appData.admin.name,password:state.appData.admin.password},settings:state.appData.settings,questions:state.appData.questions.map(({_id,...rest})=>rest),users:state.appData.users.map(({_id,...rest})=>rest)};const content="window.APP_DATA="+JSON.stringify(data,null,2)+";";const blob=new Blob([content],{type:"text/javascript"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="exam_data.js";document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(()=>URL.revokeObjectURL(url),1000);markClean();showToast(t("exportSuccess"),"success");}catch(err){showToast(t("exportFail"),"warn");}}

function exportStudentResult(){
  try{
    const user=state.quiz.currentUserInfo;
    if(!user){showToast(t("studentExportFail"),"warn");return;}
    const data=buildStudentResultData();
    const content="window.STUDENT_RESULT="+JSON.stringify(data,null,2)+";";
    const blob=new Blob([content],{type:"text/javascript"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download="student_result_"+user.name+".js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    showToast(t("studentExported"),"success");
  }catch(err){showToast(t("studentExportFail"),"warn");}
}

function loadData(data){
  state.appData.admin=(data.admin&&typeof data.admin==="object")?{name:data.admin.name||"Administrator",password:data.admin.password||"password"}:{name:"Administrator",password:"password"};
  const merged=Object.assign({},DEFAULT_SETTINGS,data.settings||{});
  state.appData.settings=merged;
  state.appData.settings.totalScore=Math.max(1,toNum(merged.totalScore,100));
  state.appData.settings.examDuration=Math.max(0,toNum(merged.examDuration,0));
  state.appData.settings.examQuestionCount=Math.max(0,toNum(merged.examQuestionCount,0));
  state.appData.settings.uidLength=UID_LENGTH_OPTIONS.indexOf(toNum(merged.uidLength,18))>=0?toNum(merged.uidLength,18):18;
  state.appData.settings.examStartTime=normalizeDateTime(merged.examStartTime);
  state.appData.settings.language=normalizeLang(merged.language);
  state.appData.settings.examTitle=String(merged.examTitle||"");
  state.appData.settings.examSubtitle=String(merged.examSubtitle||"");
  state.appData.settings.typeOrder=normalizeTypeOrder(merged.typeOrder);
  state.appData.settings.typeQuotas={single:Math.max(0,toNum((merged.typeQuotas||{}).single,0)),multiple:Math.max(0,toNum((merged.typeQuotas||{}).multiple,0)),judge:Math.max(0,toNum((merged.typeQuotas||{}).judge,0)),fill:Math.max(0,toNum((merged.typeQuotas||{}).fill,0)),short:Math.max(0,toNum((merged.typeQuotas||{}).short,0))};

  state.appData.settings.enableAudio=merged.enableAudio===true;
  state.appData.settings.audioTestText=String(merged.audioTestText||"");
  state.appData.settings.enableCloud=merged.enableCloud===true;
  state.appData.settings.cloudUrl=String(merged.cloudUrl||"");
  state.appData.settings.enableGithub=merged.enableGithub===true;
  state.appData.settings.githubToken=String(merged.githubToken||"");
  state.appData.settings.githubOwner=String(merged.githubOwner||"");
  state.appData.settings.githubRepo=String(merged.githubRepo||"");
  state.appData.settings.githubBranch=String(merged.githubBranch||"main");
  state.appData.settings.githubPath=String(merged.githubPath||"exam-system");
  state.appData.settings.githubAllowRetake=merged.githubAllowRetake!==false;
  state.appData.questions=Array.isArray(data.questions)?data.questions.filter((q)=>q&&(q.type==="fill"||q.type==="judge"||q.type==="reading"||q.type==="essay"||isSubjectiveType(q.type)||(Array.isArray(q.options)&&q.options.length>0))).map(normalizeQuestion):[];
  state.appData.users=Array.isArray(data.users)?data.users.filter((u)=>u&&u.uid).map((u)=>({_id:newId(),name:u.name||"",gender:u.gender||"other",uid:u.uid,verifyCode:u.verifyCode||""})):[];
  const regenCount=verifyImportedUsers(state.appData.users);
  state.currentTheme=state.appData.settings.theme||"dark";
  state.currentLang=normalizeLang(state.appData.settings.language||"en");
  state.quiz.active=false;
  state.quiz.answers=[];
  state.quiz.questions=[];
  state.quiz.currentUserInfo=null;
  state.quiz.pendingAdvance=null;
  state.quiz.lastResult=null;
  state.selection.questions.clear();
  state.selection.users.clear();
  state.qFilter="all";
  $("importCard").style.display="none";
  $("workspace").classList.add("active");
  $("quizArea").classList.remove("active");
  $("resultArea").classList.remove("active");
  applyTheme();
  applyLang();
  markClean();
  if(regenCount>0)showToast(t("uidVerifyWarn"),"warn");
  setTimeout(()=>{const end=getExamEndTime();if(end!==null&&Date.now()>end)showExpiredExamModal();},350);
}

function showExpiredExamModal(){openModal('<h2>'+t("examEndedTitle")+'</h2><p style="font-size:14px;color:var(--text-2);line-height:1.6">'+t("examEndedDesc")+'</p><div class="modal-actions"><button class="btn btn-secondary" id="expClose">'+t("close")+'</button><button class="btn btn-primary" id="expImport">'+t("importNewExam")+'</button></div>',false);$("expClose").onclick=()=>closeModal();$("expImport").onclick=()=>{closeModal();$("fileInput").click();};}
function isValidExamData(data){
  if(!data||!Array.isArray(data.questions)||!data.questions.length)return false;
  return data.questions.every((q)=>{
    if(!q||!q.type||!q.title)return false;
    const type=q.type==="reading"||q.type==="essay"?"short":q.type;
    if(type==="single"||type==="multiple")return Array.isArray(q.options)&&q.options.length>0;
    return true;
  });
}
function openImportChoice(){
  openModal('<h2>'+t("importChoiceTitle")+'</h2><p class="modal-tip">'+t("importChoiceDesc")+'</p><div class="import-choice"><button class="btn btn-primary btn-lg" id="importLocal">'+t("importLocal")+'</button><button class="btn btn-secondary btn-lg" id="importLink">'+t("importLink")+'</button></div><div class="modal-actions"><button class="btn btn-secondary" id="importCancel">'+t("cancel")+'</button></div>',false);
  $("importLocal").onclick=()=>{closeModal();$("fileInput").click();};
  $("importLink").onclick=openImportLinkForm;
  $("importCancel").onclick=closeModal;
}
function openImportLinkForm(){
  const last=state.appData.settings.cloudUrl||memoryGet("examCloudUrl")||"";
  openModal('<h2>'+t("importLinkTitle")+'</h2><p class="modal-tip">'+t("importLinkDesc")+'</p><div class="form-group"><label>'+t("cloudUrl")+'</label><input id="importUrlInput" type="url" value="'+esc(last)+'" placeholder="https://example.com/data.js"></div><div class="modal-actions"><button class="btn btn-secondary" id="importBack">'+t("back_btn")+'</button><button class="btn btn-primary" id="importConfirm">'+t("confirm")+'</button></div>',false);
  $("importBack").onclick=openImportChoice;
  $("importConfirm").onclick=()=>{
    const url=String($("importUrlInput").value||"").trim();
    if(!url){showToast(t("cloudUrlRequired"),"warn");return;}
    loadCloudExam(url);
  };
}
function importDataFromFile(file){if(!file)return;const reader=new FileReader();reader.onerror=()=>showToast(t("importFail"),"warn");reader.onload=(e)=>{try{const fn=new Function(e.target.result+"\nreturn (typeof window!=='undefined'&&window.APP_DATA)?window.APP_DATA:null;");const data=fn();if(!isValidExamData(data))throw new Error("invalid");loadData(data);state.remoteUrl="";state.sessionKey="file:"+(file.name||"data");showToast(t("importSuccess"),"success");}catch(err){showToast(t("importFail"),"warn");}};reader.readAsText(file);}
function createNewData(){if(state.currentUser!=="admin"){showToast(t("noPermission"),"warn");return;}const doCreate=()=>{loadData({admin:state.appData.admin,settings:state.appData.settings,questions:[],users:[]});showToast(t("newDataCreated"),"success");};if(state.dirty){confirmDialog(t("unsavedConfirmTitle"),t("unsavedConfirmDesc"),t("unsavedOk"),t("unsavedCancel"),doCreate);}else{doCreate();}}
function clearAllData(){if(state.currentUser!=="admin"){showToast(t("noPermission"),"warn");return;}if(state.quiz.active){showToast(t("cannotClearInExam"),"warn");return;}confirmDialog(t("clearDataConfirmTitle"),t("clearDataConfirm"),t("confirm"),t("cancel"),()=>{state.appData={admin:{name:"Administrator",password:"password"},settings:Object.assign({},DEFAULT_SETTINGS),questions:[],users:[]};state.currentTheme="dark";state.currentLang="en";state.currentUser="user";state.qFilter="all";state.remoteUrl="";state.sessionKey="";state.quiz.active=false;state.quiz.answers=[];state.quiz.questions=[];state.quiz.currentUserInfo=null;state.quiz.pendingAdvance=null;state.quiz.lastResult=null;state.quiz.audioConfirmedUsers.clear();saveAudioConfirmedUsers();state.selection.questions.clear();state.selection.users.clear();$("importCard").style.display="block";$("workspace").classList.remove("active");$("quizArea").classList.remove("active");$("resultArea").classList.remove("active");applyTheme();applyLang();markClean();showToast(t("clearDataDone"),"success");});}

function sampleByGroup(groups,typeOrder,limit){
  const total=typeOrder.reduce((s,tp)=>s+(groups[tp]?groups[tp].length:0),0);
  if(total<=limit){
    let out=[];
    typeOrder.forEach((tp)=>{if(groups[tp])out=out.concat(groups[tp]);});
    return out;
  }
  const quotas={};
  let allocated=0;
  typeOrder.forEach((tp)=>{
    const cnt=groups[tp]?groups[tp].length:0;
    quotas[tp]=Math.floor(limit*cnt/total);
    allocated+=quotas[tp];
  });
  let remain=limit-allocated;
  while(remain>0){
    let picked=false;
    for(let i=0;i<typeOrder.length&&remain>0;i++){
      const tp=typeOrder[i];
      if(quotas[tp]<(groups[tp]?groups[tp].length:0)){quotas[tp]++;remain--;picked=true;}
    }
    if(!picked)break;
  }
  let out=[];
  typeOrder.forEach((tp)=>{
    if(groups[tp])out=out.concat(groups[tp].slice(0,quotas[tp]));
  });
  return out;
}

function buildSessionQuestions(){
  const typeOrder=getTypeOrder();
  const base=state.appData.questions.map((q)=>{
    const norm=normalizeQuestion(q);
    const correct=norm.type==="multiple"?[...norm.correct]:norm.type==="fill"?[...norm.correct]:norm.correct;
    return {_id:norm._id,title:norm.title,image:norm.image,audio:norm.audio,audioText:norm.audioText,video:norm.video,options:norm.options.slice(),optionImages:(norm.optionImages||[]).slice(),optionAudios:(norm.optionAudios||[]).slice(),optionVideos:(norm.optionVideos||[]).slice(),optionOrder:norm.options.map((_,idx)=>idx),type:norm.type,correct,explanation:norm.explanation||""};
  });
  const groups={};
  typeOrder.forEach((tp)=>{groups[tp]=[];});
  base.forEach((q)=>{
    if(!groups[q.type])groups[q.type]=[];
    groups[q.type].push(q);
  });
  if(state.appData.settings.randomQuestions){
    typeOrder.forEach((tp)=>{groups[tp]=shuffle(groups[tp]);});
  }
  const quotas=state.appData.settings.typeQuotas||{};
  let qs=[];
  typeOrder.forEach((tp)=>{
    const list=groups[tp]||[];
    const quota=Math.max(0,toNum(quotas[tp],0));
    if(quota>0){
      qs=qs.concat(list.slice(0,quota));
    }else{
      qs=qs.concat(list);
    }
  });
  const limit=state.appData.settings.examQuestionCount;
  if(limit>0&&qs.length>limit)qs=qs.slice(0,limit);
  if(state.appData.settings.randomOptions){
    qs=qs.map((q)=>{
      if(q.type!=="single"&&q.type!=="multiple")return q;
      const opts=q.options.map((text,i)=>{
        const isCorrect=q.type==="multiple"?q.correct.indexOf(i)>=0:i===q.correct;
        return {text,isCorrect,originalIndex:i};
      });
      shuffle(opts);
      let newCorrect;
      if(q.type==="multiple"){
        newCorrect=opts.map((o,i)=>({i,ok:o.isCorrect})).filter((x)=>x.ok).map((x)=>x.i).sort((a,b)=>a-b);
      }else{
        newCorrect=opts.findIndex((o)=>o.isCorrect);
      }
      return {_id:q._id,title:q.title,image:q.image,audio:q.audio,audioText:q.audioText,video:q.video,type:q.type,options:opts.map((o)=>o.text),optionImages:opts.map((o)=>(q.optionImages||[])[o.originalIndex]||""),optionAudios:opts.map((o)=>(q.optionAudios||[])[o.originalIndex]||""),optionVideos:opts.map((o)=>(q.optionVideos||[])[o.originalIndex]||""),optionOrder:opts.map((o)=>o.originalIndex),correct:newCorrect,explanation:q.explanation||""};
    });
  }
  return qs;
}

function initQuizAnswer(q){
  if(isSubjectiveType(q.type))return "";
  if(q.type==="multiple")return [];
  if(q.type==="fill")return new Array(q.correct.length).fill("");
  return null;
}

function extractSvgMarkup(image){
  const raw=String(image==null?"":image);
  const start=raw.search(/<svg[\s>]/i);
  if(start<0)return "";
  let svg=raw.slice(start);
  const end=svg.toLowerCase().lastIndexOf("</svg>");
  if(end>=0)svg=svg.slice(0,end+6);
  else svg+="</svg>";
  const firstTagEnd=svg.indexOf(">");
  if(firstTagEnd>=0&&!/\sxmlns\s*=/.test(svg.slice(0,firstTagEnd+1))){
    svg=svg.replace(/<svg/i,'<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return svg;
}

function buildQuestionImageHtml(image){
  const raw=String(image==null?"":image).trim();
  if(!raw)return "";
  if(/^data:image\//i.test(raw))return '<img class="card-image" loading="lazy" decoding="async" src="'+esc(raw)+'" alt="">';
  if(/^<img[\s>]/i.test(raw))return '<div class="card-image-wrap">'+raw+'</div>';
  const svg=extractSvgMarkup(raw);
  if(svg)return '<div class="card-image svg-image">'+svg+'</div>';
  return '<img class="card-image" loading="lazy" decoding="async" src="'+esc(raw)+'" alt="">';
}

function renderQuizCards(){
  const container=$("cardsContainer");
  container.innerHTML="";
  if(state.quiz.questions.length===0){
    container.innerHTML='<div class="card active"><div class="empty-state">'+t("noQuestions")+'</div></div>';
    return;
  }
  state.quiz.questions.forEach((q,i)=>{
    const isEn=state.currentLang==="en";
    const qTitle=isEn&&q.title_en?q.title_en:q.title;
    const qOpts=isEn&&Array.isArray(q.options_en)&&q.options_en.length===q.options.length?q.options_en:q.options;
    const qExp=isEn&&q.explanation_en?q.explanation_en:(q.explanation||"");
    const card=document.createElement("div");
    card.className="card"+(i===state.quiz.currentIndex?" active":"");
    const htmlParts=[];
    if(q.image){
      const imageHtml=buildQuestionImageHtml(q.image);
      if(imageHtml)htmlParts.push(imageHtml);
    }
    if(q.audio){
      htmlParts.push('<div class="card-audio"><audio controlslist="nodownload noplaybackrate" disablepictureinpicture preload="metadata" src="'+esc(mediaSrc(q.audio))+'" data-auto="1" data-limit="'+(q.audioLimit||0)+'"></audio></div>');
    }
    if(q.audioText){
      htmlParts.push('<div class="card-audio card-audio-text"><button type="button" class="btn btn-secondary audio-play-btn" data-q="'+i+'">'+t("playAudioText")+'</button><span class="audio-text-hint">'+t("audioTextLabel")+'</span></div>');
    }
    if(q.video){
      htmlParts.push('<div class="card-video"><video controlslist="nodownload noplaybackrate" disablepictureinpicture preload="metadata" src="'+esc(mediaSrc(q.video))+'" data-auto="1" data-limit="'+(q.videoLimit||0)+'"></video></div>');
    }
    htmlParts.push('<div class="q-header"><div class="q-num">'+(i+1)+'</div><span>'+t("progress",i+1,state.quiz.questions.length)+'</span><span class="q-type">'+typeLabel(q.type)+'</span></div>');
    if(q.type==="fill"){
      const blankCount=q.correct.length;
      const vals=Array.isArray(state.quiz.answers[i])?state.quiz.answers[i]:new Array(blankCount).fill("");
      const title=String(qTitle);
      const hasPlaceholder=countBlanks(title)>0;
      if(hasPlaceholder&&countBlanks(title)===blankCount){
        const parts=title.split(/(_{3,}|空\s*\d+)/g);
        let inl='<div class="fill-inline-text">';
        let blankIndex=0;
        for(let p=0;p<parts.length;p++){
          if(p%2===0){
            inl+='<span>'+esc(parts[p])+'</span>';
          }else{
            const b=blankIndex++;
            inl+='<span class="fill-blank"><span class="fill-blank-no">'+esc(t("blankAnswerLabel",b+1))+'</span><input class="fill-inline-input" type="text" data-q="'+i+'" data-blank="'+b+'" value="'+esc(vals[b]||"")+'" placeholder="'+esc(t("fillAnswer"))+'" autocomplete="off"></span>';
          }
        }
        inl+='</div>';
        htmlParts.push(inl);
      }else{
        htmlParts.push('<div class="q-text">'+esc(title)+'</div>');
        let list='<div class="fill-list-box">';
        for(let b=0;b<blankCount;b++){
          list+='<div class="fill-list-row"><span class="fill-index">'+esc(t("blankAnswerLabel",b+1))+'</span><input class="fill-input" type="text" data-q="'+i+'" data-blank="'+b+'" value="'+esc(vals[b]||"")+'" placeholder="'+esc(t("fillPlaceholder"))+'" autocomplete="off"></div>';
        }
        list+='</div>';
        htmlParts.push(list);
      }
    }else if(isSubjectiveType(q.type)){
      const val=typeof state.quiz.answers[i]==="string"?state.quiz.answers[i]:"";
      const rows=q.type==="essay"?10:(q.type==="reading"?8:5);
      htmlParts.push('<div class="q-text'+(q.type==="reading"?" reading-passage":"")+'">'+esc(qTitle)+'</div>');
      htmlParts.push('<div class="subjective-box"><textarea class="subjective-input" data-q="'+i+'" rows="'+rows+'" placeholder="'+esc(t("subjectivePlaceholder"))+'">'+esc(val)+'</textarea><div class="subjective-meta" data-count="'+i+'">'+esc(t("charCount",val.length))+'</div></div>');
    }else{
      htmlParts.push('<div class="q-text">'+esc(qTitle)+'</div>');
      if(q.type==="judge"){
        const optParts=['<div class="options judge-options">'];
        [t("trueLabel"),t("falseLabel")].forEach((opt,j)=>{
          const selected=state.quiz.answers[i]===j;
          const cls="option judge-option"+(selected?" selected":"");
          optParts.push('<div class="'+cls+'" data-q="'+i+'" data-opt="'+j+'"><div class="judge-symbol">'+esc(opt)+'</div></div>');
        });
        optParts.push('</div>');
        htmlParts.push(optParts.join(""));
      }else{
        const optParts=['<div class="options">'];
        qOpts.forEach((opt,j)=>{
          const letter=String.fromCharCode(65+j);
          let selected;
          if(q.type==="multiple"){
            selected=Array.isArray(state.quiz.answers[i])&&state.quiz.answers[i].indexOf(j)>=0;
          }else{
            selected=state.quiz.answers[i]===j;
          }
          const cls="option"+(selected?" selected":"");
          optParts.push('<div class="'+cls+'" data-q="'+i+'" data-opt="'+j+'"><div class="option-letter">'+letter+'</div>'+optionContentHtml(opt,(q.optionImages||[])[j]||"")+(((q.optionAudios||[])[j])?'<audio class="opt-audio" controls controlslist="nodownload noplaybackrate" disablepictureinpicture preload="none" src="'+esc(mediaSrc((q.optionAudios||[])[j]))+'" data-auto="'+(((q.optionAudioAuto||[])[j])?"1":"0")+'" data-limit="'+(((q.optionAudioLimit||[])[j])||0)+'"></audio>':'')+(((q.optionVideos||[])[j])?'<video class="opt-video" controls controlslist="nodownload noplaybackrate" disablepictureinpicture preload="none" src="'+esc(mediaSrc((q.optionVideos||[])[j]))+'" data-auto="'+(((q.optionVideoAuto||[])[j])?"1":"0")+'" data-limit="'+(((q.optionVideoLimit||[])[j])||0)+'"></video>':'')+'</div>');
        });
        optParts.push('</div>');
        htmlParts.push(optParts.join(""));
      }
    }
    card.innerHTML=htmlParts.join("");
    container.appendChild(card);
  });
  container.querySelectorAll(".option audio,.option video").forEach((media)=>{media.onclick=(e)=>e.stopPropagation();});
  container.querySelectorAll("img").forEach((img)=>{img.draggable=false;img.oncontextmenu=(e)=>e.preventDefault();});
  container.querySelectorAll("audio").forEach((a)=>{a.onplaying=()=>{container.querySelectorAll("audio").forEach((b)=>{if(b!==a){try{b.pause();}catch(_){}}});};});
  container.querySelectorAll(".option").forEach((el)=>{
    el.onclick=()=>handleOptionClick(el);
  });
  container.querySelectorAll(".fill-input,.fill-inline-input").forEach((input)=>{
    const qi=Number(input.dataset.q);
    const b=Number(input.dataset.blank);
    input.oninput=(e)=>{
      const q=state.quiz.questions[qi];
      if(!q)return;
      if(!Array.isArray(state.quiz.answers[qi])){
        state.quiz.answers[qi]=new Array(q.correct.length).fill("");
      }
      state.quiz.answers[qi][b]=e.target.value;
      updateProgress();
    };
  });
  container.querySelectorAll(".subjective-input").forEach((input)=>{
    const qi=Number(input.dataset.q);
    input.oninput=(e)=>{
      state.quiz.answers[qi]=e.target.value;
      const meta=container.querySelector('.subjective-meta[data-count="'+qi+'"]');
      if(meta)meta.textContent=t("charCount",e.target.value.length);
      updateProgress();
    };
  });
  container.querySelectorAll(".audio-play-btn").forEach((btn)=>{
    btn.onclick=()=>{
      const qi=Number(btn.dataset.q);
      const q=state.quiz.questions[qi];
      if(!q||!q.audioText)return;
      container.querySelectorAll("audio").forEach((a)=>{try{a.pause();}catch(_){}});
      container.querySelectorAll(".audio-play-btn").forEach((b)=>{b.disabled=false;b.textContent=t("playAudioText");});
      btn.disabled=true;
      btn.textContent=t("audioPlaying");
      playSpeech(q.audioText,()=>{
        btn.disabled=false;
        btn.textContent=t("playAudioText");
      });
    };
  });
  const mediaNodes=Array.from(container.querySelectorAll("audio,video"));
  mediaNodes.forEach((media)=>{
    media.setAttribute("controlsList","nodownload");
    media.oncontextmenu=(e)=>e.preventDefault();
    media.onratechange=()=>{if(media.playbackRate!==1)media.playbackRate=1;};
    media.oncontextmenu=(e)=>e.preventDefault();
    media.addEventListener("contextmenu",(e)=>e.preventDefault());
    media.onseeking=()=>{
      const lim=Number(media.dataset.limit||0);
      if(lim>0&&Number(media.dataset.plays||0)>=lim){try{media.pause();media.currentTime=0;}catch(_){}showToast(t("mediaReplayExceeded"),"warn");}
    };
    media.onplay=()=>{
      mediaNodes.forEach((other)=>{if(other!==media){try{other.pause();}catch(_){}}});
      stopSpeech();
      const limit=Number(media.dataset.limit||0);
      if(limit>0){
        const used=Number(media.dataset.plays||"0");
        if(used>=limit){
          try{media.pause();}catch(_){}
          try{media.remove();}catch(_){}
          showToast(t("mediaReplayExceeded"),"warn");
          return;
        }
        media.dataset.plays=String(used+1);
      }
    };
  });
}

function handleOptionClick(el){
  if(!state.quiz.active)return;
  const qi=Number(el.dataset.q);
  const oi=Number(el.dataset.opt);
  const q=state.quiz.questions[qi];
  if(!q)return;
  if(state.quiz.pendingAdvance){
    clearTimeout(state.quiz.pendingAdvance);
    state.quiz.pendingAdvance=null;
  }
  if(q.type==="multiple"){
    let current=Array.isArray(state.quiz.answers[qi])?[...state.quiz.answers[qi]]:[];
    const idx=current.indexOf(oi);
    if(idx>=0)current.splice(idx,1);
    else current.push(oi);
    current.sort((a,b)=>a-b);
    state.quiz.answers[qi]=current;
  }else{
    state.quiz.answers[qi]=oi;
    if(qi===state.quiz.currentIndex&&state.quiz.currentIndex<state.quiz.questions.length-1){
      state.quiz.pendingAdvance=setTimeout(()=>{
        if(state.quiz.active&&state.quiz.currentIndex===qi){
          state.quiz.currentIndex++;
          updateQuizUI();
        }
      },280);
    }
  }
  const card=el.closest(".card");
  if(card){
    const q2=state.quiz.questions[qi];
    card.querySelectorAll(".option").forEach((optEl)=>{
      const oi2=Number(optEl.dataset.opt);
      let sel;
      if(q2.type==="multiple"){
        sel=Array.isArray(state.quiz.answers[qi])&&state.quiz.answers[qi].indexOf(oi2)>=0;
      }else{
        sel=state.quiz.answers[qi]===oi2;
      }
      optEl.classList.toggle("selected",sel);
    });
  }
  updateProgress();
}

function updateProgress(){
  const total=state.quiz.questions.length;
  let answered=0;
  state.quiz.questions.forEach((q,i)=>{
    const a=state.quiz.answers[i];
    if(q.type==="multiple"){
      if(Array.isArray(a)&&a.length>0)answered++;
    }else if(q.type==="fill"){
      const arr=Array.isArray(a)?a:[];
      if(arr.length===q.correct.length&&arr.every((x)=>String(x==null?"":x).trim().length>0))answered++;
    }else if(isSubjectiveType(q.type)){
      if(String(a==null?"":a).trim().length>0)answered++;
    }else{
      if(a!==null&&a!==undefined)answered++;
    }
  });
  $("progressText").textContent=t("progress",answered,total);
}

function hasQuizAnswer(a,type){
  if(type==="multiple")return Array.isArray(a)&&a.length>0;
  if(type==="fill")return Array.isArray(a)&&a.some((x)=>String(x==null?"":x).trim()!=="");
  if(isSubjectiveType(type))return String(a==null?"":a).trim()!=="";
  return a!==null&&a!==undefined;
}
function goToQuestion(i){
  if(i<0||i>=state.quiz.questions.length)return;
  state.quiz.currentIndex=i;
  updateQuizUI();
}
function renderQuestionNav(){
  const wrap=$("qNavWrap");
  if(!wrap)return;
  const qs=state.quiz.questions||[];
  if(!qs.length){wrap.innerHTML="";return;}
  const groups=state.appData.settings.questionGroups||{};
  const order=state.appData.settings.typeOrder||["single","multiple","judge","fill","short"];
  const curIndex=state.quiz.currentIndex;
  const statusText=(stateKey)=>stateKey==="active"?t("inProgress"):(stateKey==="done"?t("completed"):t("notCompleted"));
  const curStatus=t("inProgress");
  let html='<div class="custom-select q-jump-select" id="qJump" data-value="'+curIndex+'">';
  html+='<button type="button" class="custom-select-btn"><span class="custom-select-label"><span class="q-jump-num">'+esc(t("questionNo",curIndex+1))+'</span><span class="q-jump-status active">'+esc(curStatus)+'</span></span></button>';
  html+='<div class="custom-select-menu">';
  order.forEach((tp)=>{
    const idxs=[];
    qs.forEach((q,i)=>{if(q.type===tp)idxs.push(i);});
    if(!idxs.length)return;
    html+='<div class="custom-select-group-label">'+esc((groups[tp]||typeLabel(tp))+" ("+idxs.length+")")+'</div>';
    idxs.forEach((i)=>{
      const q=qs[i];
      const done=hasQuizAnswer(state.quiz.answers[i],q.type);
      const cls=i===curIndex?"active":(done?"done":"pending");
      html+='<button type="button" class="custom-select-option q-jump-option '+cls+(i===curIndex?" selected":"")+'" data-value="'+i+'"><span class="q-jump-num">'+esc(t("questionNo",i+1))+'</span><span class="q-jump-status '+cls+'">'+esc(statusText(cls))+'</span></button>';
    });
  });
  html+='</div></div>';
  wrap.innerHTML=html;
  const sel=$("qJump");
  if(!sel)return;
  const btn=sel.querySelector(".custom-select-btn");
  if(btn){
    btn.onclick=(e)=>{
      e.stopPropagation();
      document.querySelectorAll(".custom-select").forEach((s)=>{if(s!==sel)s.classList.remove("open");});
      sel.classList.toggle("open");
    };
  }
  sel.querySelectorAll(".q-jump-option").forEach((opt)=>{
    opt.onclick=(e)=>{
      e.stopPropagation();
      sel.classList.remove("open");
      goToQuestion(Number(opt.dataset.value));
    };
  });
}
function questionPickerHtml(){
  const qs=state.quiz.questions||[];
  if(!qs.length)return "";
  const groups={};
  qs.forEach((q,i)=>{
    const key=q.group||typeLabel(q.type);
    (groups[key]=groups[key]||[]).push(i);
  });
  let html='<div class="q-pick-list">';
  Object.keys(groups).forEach((key)=>{
    const idxs=groups[key];
    html+='<div class="q-pick-group"><div class="q-pick-title">'+esc(key)+' ('+idxs.length+')</div><div class="q-pick-items">';
    idxs.forEach((i)=>{
      const cur=i===state.quiz.currentIndex;
      const done=hasQuizAnswer(state.quiz.answers[i],qs[i].type);
      const statusText=cur?t("inProgress"):(done?t("completed"):t("notCompleted"));
      html+='<button type="button" class="q-pick-item'+(cur?" current":"")+(done?" done":"")+'" data-q="'+i+'" title="'+esc(t("questionNo",i+1)+" · "+statusText)+'">'+(i+1)+'</button>';
    });
    html+='</div></div>';
  });
  return html+'</div>';
}
function openQuestionPicker(){
  if(!(state.quiz.questions||[]).length)return;
  openModal('<h2>'+t("qListTitle")+'</h2><div class="q-pick-legend"><span class="grader-badge done">'+t("completed")+'</span><span class="grader-badge active">'+t("inProgress")+'</span><span class="grader-badge pending">'+t("notCompleted")+'</span></div>'+questionPickerHtml()+'<div class="modal-actions"><button class="btn btn-secondary" id="qPickClose">'+t("close")+'</button></div>',false);
  document.querySelectorAll(".q-pick-item").forEach((btn)=>btn.onclick=()=>{closeModal();goToQuestion(Number(btn.dataset.q));});
  $("qPickClose").onclick=closeModal;
}
function updateQuizUI(){
  stopSpeech();
  const cards=$("cardsContainer").querySelectorAll(".card");
  cards.forEach((card,i)=>{
    const active=i===state.quiz.currentIndex;
    card.classList.toggle("active",active);
    if(!active){
      card.querySelectorAll("audio,video").forEach((a)=>{try{a.pause();}catch(_){}});
      card.querySelectorAll(".audio-play-btn").forEach((btn)=>{btn.disabled=false;btn.textContent=t("playAudioText");});
    }
  });
  const activeCard=cards[state.quiz.currentIndex];
  if(activeCard){
    activeCard.querySelectorAll("audio[data-auto='1'],video[data-auto='1']").forEach((media)=>{
      if(Number(media.dataset.plays||"0")>0)return;
      try{media.currentTime=0;}catch(_){}
      media.play().catch(()=>{});
    });
  }
  $("prevBtn").disabled=state.quiz.currentIndex===0;
  $("nextBtn").disabled=state.quiz.currentIndex>=state.quiz.questions.length-1;
  updateProgress();
  renderQuestionNav();
}
function formatTime(sec){const m=Math.floor(sec/60);const s=sec%60;return m+":"+String(s).padStart(2,"0");}
function formatHMS(sec){const h=Math.floor(sec/3600);const m=Math.floor((sec%3600)/60);const s=sec%60;return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");}

function showWaitingOverlay(startTime){
  $("waitingOverlay").classList.add("open");
  const update=()=>{
    const remain=Math.max(0,Math.floor((startTime-Date.now())/1000));
    $("waitingCountdown").textContent=formatHMS(remain);
    if(remain<=0){
      clearInterval(state.quiz.waitInterval);
      state.quiz.waitInterval=null;
      $("waitingOverlay").classList.remove("open");
      requestFullscreenFlow(()=>showPreExamFlow(state.quiz.currentUserInfo));
    }
  };
  update();
  state.quiz.waitInterval=setInterval(update,1000);
}
function hideWaitingOverlay(){$("waitingOverlay").classList.remove("open");if(state.quiz.waitInterval){clearInterval(state.quiz.waitInterval);state.quiz.waitInterval=null;}}
function isFullscreen(){return!!(document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement);}
function stopFullscreenWatch(){
  if(state.fullscreen.watch){clearInterval(state.fullscreen.watch);state.fullscreen.watch=null;}
}
function startFullscreenWatch(){
  stopFullscreenWatch();
  state.fullscreen.watch=setInterval(()=>{
    if(state.fullscreen.loggingOut||!state.fullscreen.logoutOnExit||!state.fullscreen.entered)return;
    if(!isFullscreen()){
      showToast(t("fullscreenExitLogout"),"warn");
      logoutExam();
    }
  },500);
}
function requestFullscreenFlow(onSuccess){state.fullscreen.onSuccess=onSuccess;state.fullscreen.countdown=FULLSCREEN_TIMEOUT;state.fullscreen.active=true;state.fullscreen.logoutOnExit=true;$("fullscreenCountdown").textContent=state.fullscreen.countdown;$("fullscreenDesc").textContent=t("fullscreenDesc",state.fullscreen.countdown);$("fullscreenOverlay").classList.add("open");clearInterval(state.fullscreen.interval);state.fullscreen.interval=setInterval(()=>{if(isFullscreen()){clearInterval(state.fullscreen.interval);state.fullscreen.interval=null;state.fullscreen.active=false;state.fullscreen.entered=true;startFullscreenWatch();$("fullscreenOverlay").classList.remove("open");if(state.fullscreen.onSuccess){const cb=state.fullscreen.onSuccess;state.fullscreen.onSuccess=null;cb();}return;}state.fullscreen.countdown--;$("fullscreenCountdown").textContent=state.fullscreen.countdown;$("fullscreenDesc").textContent=t("fullscreenDesc",state.fullscreen.countdown);if(state.fullscreen.countdown<=0){clearInterval(state.fullscreen.interval);state.fullscreen.interval=null;state.fullscreen.active=false;state.fullscreen.onSuccess=null;$("fullscreenOverlay").classList.remove("open");showToast(t("fullscreenTimeout"),"warn");restartFlow();}},1000);}
function cancelFullscreenFlow(){if(state.fullscreen.interval)clearInterval(state.fullscreen.interval);state.fullscreen.interval=null;state.fullscreen.active=false;state.fullscreen.logoutOnExit=false;stopFullscreenWatch();state.fullscreen.onSuccess=null;$("fullscreenOverlay").classList.remove("open");}
function restartFlow(){
  stopAllMedia();
  stopFullscreenWatch();
  state.fullscreen.onSuccess=null;
  if(state.quiz.pendingAdvance){clearTimeout(state.quiz.pendingAdvance);state.quiz.pendingAdvance=null;}
  if(state.quiz.timerInterval){clearInterval(state.quiz.timerInterval);state.quiz.timerInterval=null;}
  if(state.quiz.waitInterval){clearInterval(state.quiz.waitInterval);state.quiz.waitInterval=null;}
  state.quiz.active=false;
  state.fullscreen.entered=false;
  state.fullscreen.logoutOnExit=false;
  if(isFullscreen()&&document.exitFullscreen){document.exitFullscreen().catch(()=>{});}
  state.quiz.answers=[];
  state.quiz.currentIndex=0;
  state.quiz.questions=[];
  state.quiz.currentUserInfo=null;
  state.quiz.lastResult=null;
  $("waitingOverlay").classList.remove("open");
  $("fullscreenOverlay").classList.remove("open");
  $("resultArea").classList.remove("active");
  $("quizArea").classList.remove("active");
  $("userBanner").style.display="none";
  updateRoleUI();
  applyLang();
}
function getAudioTestText(){const custom=state.appData.settings.audioTestText;if(custom&&custom.trim())return custom;return t("audioTestContent");}
function stopSpeech(){
  speechToken++;
  currentUtterance=null;
  if(window.speechSynthesis){try{window.speechSynthesis.cancel();}catch(err){}}
}
function stopAllMedia(){
  stopSpeech();
  document.querySelectorAll("audio").forEach((a)=>{try{a.pause();}catch(err){}});
  document.querySelectorAll(".audio-play-btn").forEach((btn)=>{btn.disabled=false;btn.textContent=t("playAudioText");});
}
function playSpeech(text,onEnd){
  if(!window.speechSynthesis){showToast(t("playbackNotSupported"),"warn");if(onEnd)onEnd();return;}
  stopSpeech();
  const token=speechToken;
  const u=new SpeechSynthesisUtterance(text);
  u.lang=/[\u3040-\u30ff\u3400-\u9fff]/.test(String(text||""))?"zh-CN":"en-US";
  u.rate=0.95;
  u.pitch=1;
  u.onend=()=>{if(currentUtterance===u)currentUtterance=null;if(token===speechToken&&onEnd)onEnd();};
  u.onerror=()=>{if(currentUtterance===u)currentUtterance=null;if(token===speechToken&&onEnd)onEnd();};
  currentUtterance=u;
  window.speechSynthesis.speak(u);
}
function normalizeAudioText(text){
  return String(text==null?"":text).toLowerCase().replace(/[\s\p{P}\p{S}]/gu,"");
}

function showPreExamFlow(userInfo){
  if(state.appData.questions.length===0){showToast(t("noQuestionsWarning"),"warn");return;}
  const s=state.appData.settings;
  const hasExamInfo=!!((s.examTitle&&s.examTitle.trim())||(s.examSubtitle&&s.examSubtitle.trim()));
  const hasNotice=!!(s.noticeText&&s.noticeText.trim());
  const userKey=userInfo?userInfo.uid:"__guest__";
  const hasAudio=!!s.enableAudio&&!state.quiz.audioConfirmedUsers.has(userKey);
  const steps=[];
  if(hasExamInfo)steps.push("examInfo");
  if(hasNotice)steps.push("notice");
  if(hasAudio)steps.push("audio");
  steps.push("info");
  let stepIndex=0;
  function renderStep(){
    const step=steps[stepIndex];
    if(step==="examInfo")renderExamInfoStep();
    else if(step==="notice")renderNoticeStep();
    else if(step==="audio")renderAudioStep();
    else if(step==="info")renderInfoStep();
  }
  function goNext(){stepIndex++;if(stepIndex>=steps.length){beginExamAfterLogin(userInfo);return;}renderStep();}
  function renderExamInfoStep(){
    const title=(s.examTitle||"").trim();
    const subtitle=(s.examSubtitle||"").trim();
    let inner='<div class="exam-info-box">';
    if(title)inner+='<div class="exam-info-title">'+esc(title)+'</div>';
    if(title&&subtitle)inner+='<div class="exam-info-divider"></div>';
    if(subtitle)inner+='<div class="exam-info-subtitle">'+esc(subtitle)+'</div>';
    inner+='</div>';
    openModal(inner+'<div class="modal-actions"><button class="btn btn-secondary" id="preCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="preNext">'+t("examInfoContinue")+'</button></div>',false);
    $("preNext").onclick=()=>{goNext();};
    $("preCancel").onclick=()=>{closeModal();restartFlow();};
  }
  function renderNoticeStep(){
    openModal('<h2>'+t("noticeTitleDisplay")+'</h2><div class="notice-box selectable">'+esc(s.noticeText)+'</div><div class="checkbox-row"><input type="checkbox" id="noticeCheck"><span>'+t("noticeConfirm")+'</span></div><div class="modal-actions"><button class="btn btn-secondary" id="preCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="preNext" disabled>'+t("continueBtn")+'</button></div>',false);
    const check=$("noticeCheck");const nextBtn=$("preNext");
    check.onchange=()=>{nextBtn.disabled=!check.checked;};
    nextBtn.onclick=()=>{goNext();};
    $("preCancel").onclick=()=>{closeModal();restartFlow();};
  }
  function renderAudioStep(){
  openModal('<h2>'+t("audioTestTitle")+'</h2><p style="font-size:13px;color:var(--text-3);line-height:1.6">'+t("audioTestDesc")+'</p><div class="audio-test-box"><button class="btn btn-secondary" id="playAudioBtn">'+t("audioTestPlay")+'</button><div class="audio-test-status" id="audioStatus"></div><button class="btn btn-primary" id="confirmAudioBtn" style="display:none">'+t("audioTestConfirm")+'</button></div><div class="modal-actions"><button class="btn btn-secondary" id="preCancel">'+t("cancel")+'</button></div>',false);
  const playBtn=$("playAudioBtn");
  const statusEl=$("audioStatus");
  const confirmBtn=$("confirmAudioBtn");
  playBtn.onclick=()=>{
    playBtn.disabled=true;
    statusEl.textContent=t("audioPlaying");
    confirmBtn.style.display="none";
    playSpeech(getAudioTestText(),()=>{
      playBtn.disabled=false;
      statusEl.textContent="";
      confirmBtn.style.display="inline-flex";
    });
  };
  confirmBtn.onclick=()=>{if(userInfo){state.quiz.audioConfirmedUsers.add(userKey);saveAudioConfirmedUsers();}goNext();};
  $("preCancel").onclick=()=>{stopAllMedia();closeModal();restartFlow();};
}
function renderInfoStep(){
    const avatarText=(userInfo.name||"?").charAt(0).toUpperCase();
    const genderKey=userInfo.gender==="male"?"male":userInfo.gender==="female"?"female":"other";
    const examTime=s.examStartTime?new Date(s.examStartTime).toLocaleString():t("startModeUnlimited");
    const dur=s.examDuration>0?s.examDuration+" "+t("minutes"):t("examDurationUnlimited");
    const subject=s.subject||t("unknown");
    openModal('<h2>'+t("candidateInfoTitle")+'</h2><p style="font-size:13px;color:var(--text-3);line-height:1.6">'+t("candidateInfoDesc")+'</p><div class="info-card"><div class="info-avatar">'+esc(avatarText)+'</div><div class="info-row"><span class="info-label">'+t("userName")+'</span><span class="info-value">'+esc(userInfo.name)+'</span></div><div class="info-row"><span class="info-label">'+t("uid")+'</span><span class="info-value selectable" style="font-family:ui-monospace,monospace;font-size:12px">'+esc(userInfo.uid)+'</span></div><div class="info-row"><span class="info-label">'+t("gender")+'</span><span class="info-value">'+t(genderKey)+'</span></div><div class="info-row"><span class="info-label">'+t("examSubject")+'</span><span class="info-value">'+esc(subject)+'</span></div><div class="info-row"><span class="info-label">'+t("examTime")+'</span><span class="info-value">'+esc(examTime)+'</span></div><div class="info-row"><span class="info-label">'+t("examDurationLabel")+'</span><span class="info-value">'+esc(dur)+'</span></div></div><div class="modal-actions"><button class="btn btn-secondary" id="preCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="confirmInfoBtn">'+t("startAfterConfirm")+'</button></div>',false);
    $("confirmInfoBtn").onclick=()=>{goNext();};
    $("preCancel").onclick=()=>{closeModal();restartFlow();};
  }
  renderStep();
}

function beginExamAfterLogin(userInfo){
  if(state.appData.questions.length===0){showToast(t("noQuestionsWarning"),"warn");return;}
  const win=checkExamTimeWindow();
  if(!win.ok){
    closeModal();
    if(win.reason==="ended"){showExpiredExamModal();return;}
    showWaitingOverlay(win.startTime);
    return;
  }
  closeModal();
  state.quiz.questions=buildSessionQuestions();
  state.quiz.active=true;
  state.fullscreen.entered=true;
  startFullscreenWatch();
  state.quiz.currentIndex=0;
  state.quiz.answers=state.quiz.questions.map((q)=>initQuizAnswer(q));
  state.quiz.currentUserInfo=userInfo||null;
  state.quiz.pendingAdvance=null;
  $("adminView").style.display="none";
  $("userView").style.display="none";
  $("quizArea").classList.add("active");
  $("resultArea").classList.remove("active");
  const banner=$("userBanner");
  if(userInfo){
    banner.style.display="flex";
    $("userBannerName").textContent=userInfo.name;
    $("userBannerUid").textContent=t("uid")+" · "+userInfo.uid;
  }else{
    banner.style.display="none";
  }
  renderQuizCards();
  updateProgress();
  if(state.quiz.timerInterval)clearInterval(state.quiz.timerInterval);
  const timerEl=$("timerDisplay");
  const dur=state.appData.settings.examDuration;
  if(dur&&dur>0){
    let remaining=dur*60;
    const endTime=getExamEndTime();
    if(endTime!==null)remaining=Math.max(0,Math.floor((endTime-Date.now())/1000));
    if(remaining<=0){restartFlow();showExpiredExamModal();return;}
    timerEl.style.display="inline";
    timerEl.textContent=formatTime(remaining);
    timerEl.classList.toggle("warning",remaining<300);
    timerEl.classList.toggle("critical",remaining<60);
    state.quiz.timerInterval=setInterval(()=>{
      remaining--;
      if(remaining<=0){
        clearInterval(state.quiz.timerInterval);
        state.quiz.timerInterval=null;
        submitQuiz(true);
      }else{
        timerEl.textContent=formatTime(remaining);
        timerEl.classList.toggle("warning",remaining<300&&remaining>=60);
        timerEl.classList.toggle("critical",remaining<60);
      }
    },1000);
  }else{
    timerEl.style.display="none";
  }
}

function startQuiz(userInfo){
  const win=checkExamTimeWindow();
  state.quiz.currentUserInfo=userInfo||null;
  if(userInfo&&!state.appData.settings.githubAllowRetake&&hasUploadedExam(userInfo.uid)){showToast(t("retakeNotAllowed"),"warn");return;}
  if(!win.ok){
    if(win.reason==="ended"){showExpiredExamModal();return;}
    if(win.reason==="notStarted"){showWaitingOverlay(win.startTime);return;}
  }
  requestFullscreenFlow(()=>{showPreExamFlow(userInfo);});
}

function submitQuiz(timeUp){
  if(state.quiz.pendingAdvance){clearTimeout(state.quiz.pendingAdvance);state.quiz.pendingAdvance=null;}
  if(!timeUp){
    let reqMissing=0;
    state.quiz.questions.forEach((q,i)=>{if(q.required&&!hasQuizAnswer(state.quiz.answers[i],q.type))reqMissing++;});
    if(reqMissing>0){showToast(t("mustAnswerAll"),"warn");return;}
  }
  if(!timeUp&&state.appData.settings.requireAll){
    let unanswered=0;
    state.quiz.questions.forEach((q,i)=>{
      const a=state.quiz.answers[i];
      if(q.type==="multiple"){if(!Array.isArray(a)||a.length===0)unanswered++;}
      else if(q.type==="fill"){
        const arr=Array.isArray(a)?a:[];
        if(arr.length!==q.correct.length||arr.some((x)=>String(x==null?"":x).trim()===""))unanswered++;
      }
      else if(isSubjectiveType(q.type)){if(String(a==null?"":a).trim()==="")unanswered++;}
      else{if(a===null||a===undefined)unanswered++;}
    });
    if(unanswered>0){showToast(t("mustAnswerAll"),"warn");return;}
  }
  stopAllMedia();
  state.quiz.active=false;
  if(state.quiz.timerInterval){clearInterval(state.quiz.timerInterval);state.quiz.timerInterval=null;}
  $("timerDisplay").style.display="none";
  const total=state.quiz.questions.length;
  const gradedTotal=state.quiz.questions.filter((q)=>!isSubjectiveType(q.type)).length;
  const subjectiveTotal=total-gradedTotal;
  const totalScore=Math.max(1,toNum(state.appData.settings.totalScore,100));
  let correctCount=0;
  state.quiz.questions.forEach((q,i)=>{if(!isSubjectiveType(q.type)&&isAnswerCorrect(state.quiz.answers[i],q.correct,q.type))correctCount++;});
  const perScore=gradedTotal>0?totalScore/gradedTotal:0;
  let finalScore=Math.round(correctCount*perScore);
  if(finalScore>totalScore)finalScore=totalScore;
  if(finalScore<0)finalScore=0;
  state.quiz.lastResult={
    correctCount:correctCount,
    total:total,
    gradedTotal:gradedTotal,
    subjectiveTotal:subjectiveTotal,
    score:finalScore,
    totalScore:totalScore,
    timeUp:timeUp,
    questions:state.quiz.questions.map((q)=>({title:q.title,correct:q.correct,type:q.type,options:q.options.slice(),optionOrder:(q.optionOrder||[]).slice(),explanation:q.explanation||""})),
    answers:state.quiz.answers.map((a)=>Array.isArray(a)?[...a]:a)
  };
  const archiveRecord=saveArchiveRecord();
  const user=state.quiz.currentUserInfo;
  if(githubConfigured()&&user)setTimeout(()=>uploadSubmissionToGithub(archiveRecord),0);
  let summaryHtml='<div class="result-summary">';
  if(user)summaryHtml+='<div class="result-user">'+esc(user.name)+'</div>';
  summaryHtml+='<div class="result-label">'+(timeUp?t("timeUp")+" · ":"")+t("scoreLabel")+'</div>';
  summaryHtml+='<div class="result-score">'+finalScore+' / '+totalScore+'</div>';
  if(gradedTotal>0)summaryHtml+='<div class="result-sub">'+t("progressCorrect",correctCount,gradedTotal)+'</div>';
  if(subjectiveTotal>0)summaryHtml+='<div class="result-sub subjective-note">'+t("subjectivePending",subjectiveTotal)+'</div>';
  summaryHtml+='</div>';
  $("resultSummary").innerHTML=summaryHtml;
  let listHtml="";
  if(state.appData.settings.showAnswer){
    state.quiz.questions.forEach((q,i)=>{
      const userAns=state.quiz.answers[i];
      const isEn=state.currentLang==="en";
      const rTitle=isEn&&q.title_en?q.title_en:q.title;
      const rExp=isEn&&q.explanation_en?q.explanation_en:(q.explanation||"");
      const subjective=isSubjectiveType(q.type);
      const ok=!subjective&&isAnswerCorrect(userAns,q.correct,q.type);
      let lines="";
      if(subjective){
        const isEmpty=String(userAns==null?"":userAns).trim()==="";
        if(isEmpty){
          lines+='<div class="result-line wrong">'+t("notAnswered")+'</div>';
        }else{
          lines+='<div class="result-line neutral">'+t("yourAnswer",esc(formatAnswer(userAns,q.type)))+'</div>';
        }
        lines+='<div class="result-line neutral">'+t("subjectiveNotGraded")+'</div>';
      }else{
        const isEmpty=(q.type==="multiple")?(!Array.isArray(userAns)||userAns.length===0)
                     :(q.type==="fill")?(!Array.isArray(userAns)||userAns.every((x)=>String(x==null?"":x).trim()===""))
                     :(userAns===null||userAns===undefined);
        if(isEmpty){
          lines+='<div class="result-line wrong">'+t("notAnswered")+'</div>';
        }else{
          lines+='<div class="result-line '+(ok?"correct":"wrong")+'">'+t("yourAnswer",esc(formatAnswer(userAns,q.type)))+'</div>';
        }
        if(!ok){lines+='<div class="result-line correct">'+t("correctAnswer",esc(formatAnswer(q.correct,q.type)))+'</div>';}
      }
      if(q.explanation&&q.explanation.trim()){
        lines+='<div class="explanation-box"><div class="explanation-label">'+t("explanationLabel")+'</div><div class="explanation-text">'+esc(rExp)+'</div></div>';
      }
      listHtml+='<div class="result-item"><div class="result-item-title">'+(i+1)+'. '+esc(rTitle)+'</div>'+lines+'</div>';
    });
  }
  $("resultList").innerHTML=listHtml;
  renderResultActions();
  $("resultArea").classList.add("active");
  $("quizArea").classList.remove("active");
  stopFullscreenWatch();
  state.fullscreen.logoutOnExit=false;
  state.fullscreen.entered=false;
  if(isFullscreen()&&document.exitFullscreen){document.exitFullscreen().catch(()=>{});}
}

function renderResultActions(){
  const container=$("resultActions");
  container.innerHTML="";
  const user=state.quiz.currentUserInfo;
  const btnContinue=document.createElement("button");
  btnContinue.className="btn btn-primary";
  btnContinue.textContent=t("continueWithAccount");
  btnContinue.onclick=()=>{if(!user){restartFlow();return;}startQuiz(user);};
  container.appendChild(btnContinue);
  const btnNew=document.createElement("button");
  btnNew.className="btn btn-secondary";
  btnNew.textContent=t("loginNewAccount");
  btnNew.onclick=()=>{restartFlow();openLoginModal((u)=>startQuiz(u));};
  container.appendChild(btnNew);
  const btnHome=document.createElement("button");
  btnHome.className="btn btn-secondary";
  btnHome.textContent=t("backToHome");
  btnHome.onclick=()=>{restartFlow();};
  container.appendChild(btnHome);
  if(githubConfigured()&&user){
    const btnUpload=document.createElement("button");
    btnUpload.className="btn btn-secondary";
    btnUpload.textContent=t("githubUpload");
    btnUpload.onclick=uploadStudentResultToGithub;
    container.appendChild(btnUpload);
  }
  if(state.appData.settings.allowStudentExport&&user){
    const btnExp=document.createElement("button");
    btnExp.className="btn btn-secondary";
    btnExp.textContent=t("exportImage");
    btnExp.onclick=exportResultImage;
    container.appendChild(btnExp);
    const btnExp2=document.createElement("button");
    btnExp2.className="btn btn-secondary";
    btnExp2.textContent=t("exportStudent");
    btnExp2.onclick=exportStudentResult;
    container.appendChild(btnExp2);
  }
}

function exportResultImage(){
  try{
    const r=state.quiz.lastResult;
    if(!r)return;
    const user=state.quiz.currentUserInfo;
    const qs=r.questions;
    const answers=r.answers;
    const totalScore=r.totalScore;
    const finalScore=r.score;
    const showDetail=state.appData.settings.showAnswer;
    const isLight=state.currentTheme==="light";
    const bg=isLight?"#ffffff":"#161618";
    const fg=isLight?"#1a1a1e":"#f0f0f0";
    const muted=isLight?"#5a5a62":"#a8a8b0";
    const border=isLight?"#e0e0e6":"#26262a";
    const success="#22c55e";
    const danger="#ef4444";
    const fontCN="'PingFang SC','Microsoft YaHei',system-ui,sans-serif";
    const width=900;
    const padding=60;
    const headerHeight=user?260:220;
    let itemHeights=0;
    if(showDetail){
      qs.forEach((q,i)=>{
        itemHeights+=70;
        if(isSubjectiveType(q.type))itemHeights+=22;
        else if(!isAnswerCorrect(answers[i],q.correct,q.type))itemHeights+=22;
      });
    }
    const height=Math.max(600,headerHeight+itemHeights+padding+80);
    const canvas=document.createElement("canvas");
    const dpr=window.devicePixelRatio||1;
    canvas.width=width*dpr;
    canvas.height=height*dpr;
    const ctx=canvas.getContext("2d");
    ctx.scale(dpr,dpr);
    ctx.fillStyle=bg;
    ctx.fillRect(0,0,width,height);
    ctx.strokeStyle=border;
    ctx.lineWidth=2;
    ctx.strokeRect(1,1,width-2,height-2);
    ctx.textAlign="center";
    if(user){
      ctx.fillStyle=fg;
      ctx.font="600 22px "+fontCN;
      ctx.fillText(user.name,width/2,50);
    }
    ctx.fillStyle=muted;
    ctx.font="600 14px "+fontCN;
    ctx.fillText(t("scoreLabel").toUpperCase(),width/2,user?90:60);
    ctx.fillStyle=fg;
    ctx.font="700 64px "+fontCN;
    ctx.fillText(finalScore+" / "+totalScore,width/2,user?160:130);
    ctx.fillStyle=muted;
    ctx.font="500 16px "+fontCN;
    ctx.fillText(t("progressCorrect",r.correctCount,r.gradedTotal==null?r.total:r.gradedTotal),width/2,user?195:165);
    if(user){
      ctx.textAlign="left";
      ctx.fillStyle=muted;
      ctx.font="500 12px ui-monospace,monospace";
      ctx.fillText(t("uid")+": "+user.uid,padding,230);
    }
    ctx.strokeStyle=border;
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(padding,headerHeight+10);
    ctx.lineTo(width-padding,headerHeight+10);
    ctx.stroke();
    if(showDetail){
      let y=headerHeight+50;
      ctx.textAlign="left";
      qs.forEach((q,i)=>{
        const userAns=answers[i];
        const subjective=isSubjectiveType(q.type);
        const ok=!subjective&&isAnswerCorrect(userAns,q.correct,q.type);
        ctx.fillStyle=fg;
        ctx.font="600 16px "+fontCN;
        let title=(i+1)+". "+String(q.title||"").replace(/\s+/g," ");
        if(title.length>60)title=title.slice(0,60)+"...";
        ctx.fillText(title,padding,y);
        y+=24;
        ctx.font="500 13px "+fontCN;
        if(subjective){
          const ans=String(userAns==null?"":userAns).trim();
          if(!ans){
            ctx.fillStyle=danger;
            ctx.fillText(t("notAnswered"),padding+20,y);
          }else{
            ctx.fillStyle=muted;
            let txt=ans.replace(/\s+/g," ");
            if(txt.length>50)txt=txt.slice(0,50)+"...";
            ctx.fillText(t("yourAnswer",txt),padding+20,y);
          }
          y+=20;
          ctx.fillStyle=muted;
          ctx.fillText(t("subjectiveNotGraded"),padding+20,y);
          y+=8;
          return;
        }
        const isEmpty=(q.type==="multiple")?(!Array.isArray(userAns)||userAns.length===0):(q.type==="fill")?(!Array.isArray(userAns)||userAns.every((x)=>String(x==null?"":x).trim()==="")):(userAns===null||userAns===undefined);
        if(isEmpty){
          ctx.fillStyle=danger;
          ctx.fillText(t("notAnswered"),padding+20,y);
        }else{
          ctx.fillStyle=ok?success:danger;
          let txt=formatAnswer(userAns,q.type);
          if(txt.length>50)txt=txt.slice(0,50)+"...";
          ctx.fillText(t("yourAnswer",txt),padding+20,y);
        }
        y+=20;
        if(!ok){
          ctx.fillStyle=success;
          let ctxt=formatAnswer(q.correct,q.type);
          if(ctxt.length>50)ctxt=ctxt.slice(0,50)+"...";
          ctx.fillText(t("correctAnswer",ctxt),padding+20,y);
          y+=22;
        }
        y+=8;
      });
    }else{
      ctx.textAlign="center";
      ctx.fillStyle=muted;
      ctx.font="500 14px "+fontCN;
      ctx.fillText(t("showAnswerDisabled"),width/2,headerHeight+60);
    }
    ctx.fillStyle=muted;
    ctx.font="500 11px "+fontCN;
    ctx.textAlign="right";
    ctx.fillText("©"+new Date().getFullYear()+" fuey All Rights Reserved",width-padding,height-24);
    const url=canvas.toDataURL("image/png");
    const a=document.createElement("a");
    a.href=url;
    a.download="exam_result_"+Date.now()+".png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(t("imageExported"),"success");
  }catch(err){showToast(t("imageExportFail"),"warn");}
}

function openLoginModal(onSuccess){
  if(state.appData.users.length===0){
    if(state.appData.settings.allowGuest){startQuiz({name:t("guestName"),gender:"other",uid:"GUEST-"+Date.now(),verifyCode:""});return;}
    showToast(t("noUsers"),"warn");
    return;
  }
  openModal('<h2>'+t("startExam")+'</h2><div class="form-group"><label>'+t("loginName")+'</label><input id="loginName" type="text" autocomplete="off" placeholder="'+t("enterName")+'"></div><div class="form-group"><label>'+t("loginCredLabel")+'</label><input id="loginCred" type="text" autocomplete="off" placeholder="'+t("enterCred")+'"></div><div class="modal-actions"><button class="btn btn-secondary" id="loginCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="loginOk">'+t("confirm")+'</button></div>',false);
  const nameInput=$("loginName");const credInput=$("loginCred");
  setTimeout(()=>nameInput.focus(),50);
  const submit=()=>{
    const name=nameInput.value.trim();
    const cred=credInput.value.trim();
    if(!name){showToast(t("nameRequired"),"warn");nameInput.focus();return;}
    if(!cred){showToast(t("enterCred"),"warn");credInput.focus();return;}
    const user=state.appData.users.find((u)=>u.name===name);
    if(!user){showToast(t("userNotRegistered"),"warn");nameInput.value="";nameInput.focus();return;}
    let valid=false;
    if(needsVerifyCode(user.uid)){valid=cred===user.verifyCode||cred===user.uid;}
    else{valid=cred===user.uid;}
    if(!valid){showToast(t("invalidCred"),"warn");credInput.value="";credInput.focus();return;}
    closeModal();
    onSuccess(user);
  };
  $("loginCancel").onclick=closeModal;
  $("loginOk").onclick=submit;
  nameInput.onkeydown=(e)=>{if(e.key==="Enter"){e.preventDefault();credInput.focus();}};
  credInput.onkeydown=(e)=>{if(e.key==="Enter"){e.preventDefault();submit();}};
}

function getWizardSteps(){return (state.wizard.type==="single"||state.wizard.type==="multiple")?[1,2,3]:[1,3];}
function renderStepIndicator(){const steps=getWizardSteps();const currentIdx=steps.indexOf(state.wizard.step);return '<div class="step-indicator">'+steps.map((s,i)=>'<div class="step-dot'+(i<=currentIdx?" active":"")+'"></div>').join("")+'</div>';}
function buildListToolbar(prefix){return '<div class="list-toolbar"><button class="btn btn-secondary btn-sm" id="'+prefix+'SelectAll">'+t("selectAll")+'</button><button class="btn btn-secondary btn-sm" id="'+prefix+'DeselectAll">'+t("deselectAll")+'</button><button class="btn btn-danger btn-sm" id="'+prefix+'DeleteBtn">'+t("deleteSelected")+'</button><div class="spacer"></div><span class="selected-count" id="'+prefix+'SelectedCount">'+t("selectedCount",0)+'</span></div>';}
function updateListToolbar(prefix){const sel=prefix==="q"?state.selection.questions:state.selection.users;const countEl=$(prefix+"SelectedCount");const delBtn=$(prefix+"DeleteBtn");if(countEl)countEl.textContent=t("selectedCount",sel.size);if(delBtn)delBtn.disabled=sel.size===0;}
function bindListToolbar(prefix,refreshFn){
  const getSel=()=>prefix==="q"?state.selection.questions:state.selection.users;
  $(prefix+"SelectAll").onclick=()=>{
    let data;
    if(prefix==="q"){
      data=getQuestions();
      if(state.qFilter!=="all")data=data.filter((q)=>q.type===state.qFilter);
    }else{
      data=getUsers();
    }
    for(let i=0;i<data.length;i++)getSel().add(data[i]._id);
    refreshFn();
    updateListToolbar(prefix);
  };
  $(prefix+"DeselectAll").onclick=()=>{getSel().clear();refreshFn();updateListToolbar(prefix);};
  $(prefix+"DeleteBtn").onclick=()=>{
    const sel=getSel();
    if(sel.size===0)return;
    const count=sel.size;
    confirmDialog(t("delete"),t("deleteSelectedConfirm",count),t("delete"),t("cancel"),()=>{
      if(prefix==="q"){state.appData.questions=state.appData.questions.filter((item)=>!sel.has(item._id));}
      else{state.appData.users=state.appData.users.filter((item)=>!sel.has(item._id));}
      sel.clear();
      markDirty();updateStats();
      showToast(t("deleteSelectedSuccess",count),"success");
      refreshFn();
      updateListToolbar(prefix);
    });
  };
}

function renderQuestionListItems(){
  const list=$("qList");
  if(!list)return;
  let questions=getQuestions();
  if(state.qFilter!=="all"){
    questions=questions.filter((q)=>q.type===state.qFilter);
  }else{
    const order=getTypeOrder();
    questions=[...questions].sort((a,b)=>order.indexOf(a.type)-order.indexOf(b.type));
  }
  if(questions.length===0){list.innerHTML='<div class="empty-state">'+t("noQuestions")+'</div>';return;}
  list.innerHTML="";
  questions.forEach((q,i)=>{
    const item=document.createElement("div");
    item.className="list-item";
    item.draggable=true;
    item.dataset.id=q._id;
    const checked=state.selection.questions.has(q._id)?" checked":"";
    item.innerHTML='<div class="drag-handle" title="'+esc(t("dragToReorder"))+'"><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="5" cy="3" r="1.1"/><circle cx="11" cy="3" r="1.1"/><circle cx="5" cy="8" r="1.1"/><circle cx="11" cy="8" r="1.1"/><circle cx="5" cy="13" r="1.1"/><circle cx="11" cy="13" r="1.1"/></svg></div><input type="checkbox" draggable="false" data-sel="'+q._id+'"'+checked+'><div class="list-item-body"><div class="list-item-title">'+(i+1)+'. '+esc(q.title)+'</div><div class="list-item-meta">'+esc(typeLabel(q.type))+'</div></div><div class="list-item-actions"><button class="btn btn-secondary btn-sm" draggable="false" data-edit="'+q._id+'">'+t("edit")+'</button><button class="btn btn-danger btn-sm" draggable="false" data-del="'+q._id+'">'+t("delete")+'</button></div>';
    list.appendChild(item);
  });
  list.querySelectorAll("[data-edit]").forEach((btn)=>{
    btn.onclick=(e)=>{
      e.stopPropagation();
      openQuestionWizard(btn.dataset.edit);
    };
  });
  list.querySelectorAll("[data-del]").forEach((btn)=>{
    btn.onclick=()=>{
      const id=btn.dataset.del;
      confirmDialog(t("delete"),t("deleteConfirm"),t("delete"),t("cancel"),()=>{
        state.appData.questions=state.appData.questions.filter((q)=>q._id!==id);
        state.selection.questions.delete(id);
        markDirty();updateStats();
        showToast(t("questionDeleted"),"success");
        renderQuestionListItems();
        updateListToolbar("q");
      });
    };
  });
  list.querySelectorAll("[data-sel]").forEach((cb)=>{
    cb.onchange=()=>{
      const id=cb.dataset.sel;
      if(cb.checked)state.selection.questions.add(id);
      else state.selection.questions.delete(id);
      updateListToolbar("q");
    };
  });
  bindQuestionDragEvents();
}

function bindQuestionDragEvents(){
  const items=document.querySelectorAll("#qList .list-item");
  items.forEach((item)=>{
    item.addEventListener("dragstart",(e)=>{
      const t2=e.target;
      if(t2&&(t2.tagName==="INPUT"||t2.tagName==="BUTTON"||(t2.closest&&(t2.closest("input")||t2.closest("button"))))){
        e.preventDefault();
        return;
      }
      state.dragSrcId=item.dataset.id;
      item.classList.add("dragging");
      if(e.dataTransfer){
        e.dataTransfer.effectAllowed="move";
        try{
          if(TRANSPARENT_DRAG_CANVAS)e.dataTransfer.setDragImage(TRANSPARENT_DRAG_CANVAS,0,0);
          e.dataTransfer.setData("text/plain",state.dragSrcId);
        }catch(_){}
      }
    });
    item.addEventListener("dragover",(e)=>{
      e.preventDefault();
      if(e.dataTransfer)e.dataTransfer.dropEffect="move";
      if(!state.dragSrcId||state.dragSrcId===item.dataset.id)return;
      const rect=item.getBoundingClientRect();
      const midpoint=rect.top+rect.height/2;
      const isTop=e.clientY<midpoint;
      item.classList.toggle("drag-over-top",isTop);
      item.classList.toggle("drag-over-bottom",!isTop);
    });
    item.addEventListener("dragleave",(e)=>{
      if(!item.contains(e.relatedTarget)){
        item.classList.remove("drag-over-top","drag-over-bottom");
      }
    });
    item.addEventListener("drop",(e)=>{
      e.preventDefault();
      const targetId=item.dataset.id;
      const isAfter=item.classList.contains("drag-over-bottom");
      item.classList.remove("drag-over-top","drag-over-bottom");
      if(!state.dragSrcId||state.dragSrcId===targetId){state.dragSrcId=null;return;}
      reorderQuestions(state.dragSrcId,targetId,isAfter);
      state.dragSrcId=null;
    });
    item.addEventListener("dragend",()=>{
      item.classList.remove("dragging");
      document.querySelectorAll("#qList .list-item").forEach((el)=>el.classList.remove("drag-over-top","drag-over-bottom"));
      state.dragSrcId=null;
    });
  });
}

function reorderQuestions(srcId,targetId,isAfter){
  const qs=state.appData.questions;
  const srcItem=qs.find((q)=>q._id===srcId);
  const tgtItem=qs.find((q)=>q._id===targetId);
  if(!srcItem||!tgtItem)return;
  if(srcItem.type!==tgtItem.type)return;
  const order=getTypeOrder();
  const sorted=[...qs].sort((a,b)=>order.indexOf(a.type)-order.indexOf(b.type));
  const srcIdx=sorted.indexOf(srcItem);
  const tgtIdx=sorted.indexOf(tgtItem);
  if(srcIdx<0||tgtIdx<0||srcIdx===tgtIdx)return;
  sorted.splice(srcIdx,1);
  const newTgtIdx=sorted.indexOf(tgtItem);
  const insertAt=isAfter?newTgtIdx+1:newTgtIdx;
  sorted.splice(insertAt,0,srcItem);
  state.appData.questions.length=0;
  sorted.forEach((q)=>state.appData.questions.push(q));
  markDirty();
  renderQuestionListItems();
}

function renderUserListItems(){
  const list=$("uList");
  if(!list)return;
  const users=getUsers();
  if(users.length===0){list.innerHTML='<div class="empty-state">'+t("noUsers")+'</div>';return;}
  list.innerHTML="";
  users.forEach((u,i)=>{
    const item=document.createElement("div");
    item.className="list-item";
    const checked=state.selection.users.has(u._id)?" checked":"";
    const genderKey=u.gender==="male"?"male":u.gender==="female"?"female":"other";
    let verifyLine;
    if(needsVerifyCode(u.uid)){
      verifyLine='<div class="list-item-meta">'+t("verifyCode")+': '+esc(u.verifyCode||generateVerifyCode(u.uid))+'</div>';
    }else{
      verifyLine='<div class="list-item-meta">'+t("noVerifyCode")+'</div>';
    }
    item.innerHTML='<input type="checkbox" data-sel="'+u._id+'"'+checked+'><div class="list-item-body"><div class="list-item-title">'+esc(u.name)+' · '+t(genderKey)+'</div><div class="list-item-meta selectable">'+t("uid")+': '+esc(u.uid)+'</div>'+verifyLine+'</div><div class="list-item-actions"><button class="btn btn-secondary btn-sm" data-edit="'+u._id+'">'+t("edit")+'</button><button class="btn btn-danger btn-sm" data-del="'+u._id+'">'+t("delete")+'</button></div>';
    list.appendChild(item);
  });
  list.querySelectorAll("[data-edit]").forEach((btn)=>{
    btn.onclick=(e)=>{
      e.stopPropagation();
      const user=getUsers().find((u)=>u._id===btn.dataset.edit);
      if(user)openUserForm(user);
    };
  });
  list.querySelectorAll("[data-del]").forEach((btn)=>{
    btn.onclick=()=>{
      const id=btn.dataset.del;
      confirmDialog(t("delete"),t("deleteConfirm"),t("delete"),t("cancel"),()=>{
        state.appData.users=state.appData.users.filter((u)=>u._id!==id);
        state.selection.users.delete(id);
        markDirty();updateStats();
        showToast(t("userDeleted"),"success");
        renderUserListItems();
        updateListToolbar("u");
      });
    };
  });
  list.querySelectorAll("[data-sel]").forEach((cb)=>{
    cb.onchange=()=>{
      const id=cb.dataset.sel;
      if(cb.checked)state.selection.users.add(id);
      else state.selection.users.delete(id);
      updateListToolbar("u");
    };
  });
}

function bindTypeTabDragEvents(){
  const tabs=document.querySelectorAll('#qTypeTabs .type-tab[data-type]');
  tabs.forEach((tab)=>{
    tab.addEventListener('dragstart',(e)=>{
      state.dragSrcType=tab.dataset.type;
      tab.classList.add('dragging');
      if(e.dataTransfer){
        e.dataTransfer.effectAllowed='move';
        try{
          if(TRANSPARENT_DRAG_CANVAS)e.dataTransfer.setDragImage(TRANSPARENT_DRAG_CANVAS,0,0);
          e.dataTransfer.setData('text/plain',state.dragSrcType);
        }catch(_){}
      }
    });
    tab.addEventListener('dragover',(e)=>{
      e.preventDefault();
      if(!state.dragSrcType||state.dragSrcType===tab.dataset.type)return;
      if(e.dataTransfer)e.dataTransfer.dropEffect='move';
      const rect=tab.getBoundingClientRect();
      const midX=rect.left+rect.width/2;
      tab.classList.toggle('drag-over-left',e.clientX<midX);
      tab.classList.toggle('drag-over-right',e.clientX>=midX);
    });
    tab.addEventListener('dragleave',(e)=>{
      if(!tab.contains(e.relatedTarget)){
        tab.classList.remove('drag-over-left','drag-over-right');
      }
    });
    tab.addEventListener('drop',(e)=>{
      e.preventDefault();
      const rect=tab.getBoundingClientRect();
      const midX=rect.left+rect.width/2;
      const isBefore=e.clientX<midX;
      tab.classList.remove('drag-over-left','drag-over-right');
      const targetType=tab.dataset.type;
      if(!state.dragSrcType||state.dragSrcType===targetType){state.dragSrcType=null;return;}
      const order=getTypeOrder();
      const srcIdx=order.indexOf(state.dragSrcType);
      if(srcIdx<0){state.dragSrcType=null;return;}
      order.splice(srcIdx,1);
      const newTgtIdx=order.indexOf(targetType);
      const insertAt=isBefore?newTgtIdx:newTgtIdx+1;
      order.splice(insertAt,0,state.dragSrcType);
      state.appData.settings.typeOrder=order;
      state.dragSrcType=null;
      markDirty();
      renderQuestionEditorModal();
    });
    tab.addEventListener('dragend',()=>{
      tab.classList.remove('dragging');
      document.querySelectorAll('#qTypeTabs .type-tab').forEach((el)=>{
        el.classList.remove('drag-over-left','drag-over-right');
      });
      state.dragSrcType=null;
    });
  });
}

function renderQuestionEditorModal(){
  let html='<h2>'+t("setQuestions")+'</h2>';
  const order=getTypeOrder();
  html+='<div class="type-tabs" id="qTypeTabs">';
  html+='<button type="button" class="type-tab'+(state.qFilter==="all"?" active":"")+'" data-filter="all">'+t("allTypes")+'</button>';
  order.forEach((tp)=>{
    const active=state.qFilter===tp?" active":"";
    html+='<button type="button" class="type-tab'+active+'" data-type="'+tp+'" draggable="true">'+typeLabel(tp)+'</button>';
  });
  html+='</div>';
  html+='<div class="type-tabs-hint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg><span>'+t("typeTabsHint")+'</span></div>';
  html+='<div style="display:flex;justify-content:flex-end"><button class="btn btn-primary btn-sm" id="qAddBtn">+ '+t("addQuestion")+'</button></div>';
  html+=buildListToolbar("q");
  html+='<div class="list-container" id="qList" style="max-height:360px"></div>';
  html+='<div class="modal-actions"><button class="btn btn-secondary" id="qClose">'+t("close")+'</button></div>';
  openModal(html,false);
  document.querySelectorAll("#qTypeTabs .type-tab").forEach((tab)=>{
    tab.onclick=()=>{
      if(tab.dataset.filter){
        state.qFilter="all";
      }else if(tab.dataset.type){
        state.qFilter=tab.dataset.type;
      }
      renderQuestionEditorModal();
    };
  });
  bindTypeTabDragEvents();
  renderQuestionListItems();
  updateListToolbar("q");
  bindListToolbar("q",renderQuestionListItems);
  $("qAddBtn").onclick=()=>openQuestionWizard();
  $("qClose").onclick=()=>{state.selection.questions.clear();closeModal();updateStats();};
}

function renderUserEditorModal(){
  let html='<h2>'+t("setUsers")+'</h2>';
  html+='<div style="display:flex;justify-content:flex-end"><button class="btn btn-primary btn-sm" id="uAddBtn">+ '+t("addUser")+'</button></div>';
  html+=buildListToolbar("u");
  html+='<div class="list-container" id="uList" style="max-height:400px"></div>';
  html+='<div class="modal-actions"><button class="btn btn-secondary" id="uClose">'+t("close")+'</button></div>';
  openModal(html,false);
  renderUserListItems();
  updateListToolbar("u");
  bindListToolbar("u",renderUserListItems);
  $("uAddBtn").onclick=()=>openUserForm();
  $("uClose").onclick=()=>{state.selection.users.clear();closeModal();updateStats();};
}

function openQuestionEditor(){state.selection.questions.clear();renderQuestionEditorModal();}
function openUserEditor(){state.selection.users.clear();renderUserEditorModal();}

function openQuestionWizard(editId){
  const existing=editId?state.appData.questions.find((q)=>q._id===editId):null;
  if(existing){
    const optionCount=Math.max(2,(existing.options||[]).length||4);
    const fillCount=existing.type==="fill"?Math.max(1,countBlanks(existing.title)):0;
    let existingCorrect=existing.correct;
    if(existing.type==="single"||existing.type==="judge")existingCorrect=[Number(existing.correct)||0];
    else if(existing.type==="multiple")existingCorrect=Array.isArray(existing.correct)?existing.correct.map(Number):[0];
    else if(existing.type==="fill")existingCorrect=Array.isArray(existing.correct)?existing.correct.slice():[""];
    else existingCorrect=null;
    state.wizard={
      step:1,
      editId:existing._id,
      type:existing.type,
      image:existing.image||"",
      audio:existing.audio||"",
      audioText:existing.audioText||"",
      video:existing.video||"",
      title:existing.title||"",
      optionCount:optionCount,
      options:Array.from({length:optionCount},(_,i)=>(existing.options||[])[i]||""),
      optionImages:Array.from({length:optionCount},(_,i)=>(existing.optionImages||[])[i]||""),
      optionAudios:Array.from({length:optionCount},(_,i)=>(existing.optionAudios||[])[i]||""),
      optionVideos:Array.from({length:optionCount},(_,i)=>(existing.optionVideos||[])[i]||""),
      optionAudioAuto:Array.from({length:optionCount},(_,i)=>(existing.optionAudioAuto||[])[i]===true),
      optionAudioLimit:Array.from({length:optionCount},(_,i)=>Math.max(0,Number((existing.optionAudioLimit||[])[i])||0)),
      optionVideoAuto:Array.from({length:optionCount},(_,i)=>(existing.optionVideoAuto||[])[i]===true),
      optionVideoLimit:Array.from({length:optionCount},(_,i)=>Math.max(0,Number((existing.optionVideoLimit||[])[i])||0)),
      correct:existingCorrect,
      includeImage:!!existing.image,
      includeAudio:!!(existing.audio||existing.audioText),
      includeVideo:!!existing.video,
      audioAuto:existing.audioAuto===true,
      audioLimit:Math.max(0,Number(existing.audioLimit)||0),
      videoAuto:existing.videoAuto===true,
      videoLimit:Math.max(0,Number(existing.videoLimit)||0),
      includeExplanation:!!existing.explanation,
      explanation:existing.explanation||"",
      blankAnswers:existing.type==="fill"?Array.from({length:fillCount},(_,i)=>(existingCorrect||[])[i]||""):[]
    };
    renderWizard();
    return;
  }
  const defaultType=(state.qFilter&&state.qFilter!=="all")?state.qFilter:"single";
  state.wizard={
    step:1,
    editId:null,
    type:defaultType,
    image:"",
    audio:"",
    audioText:"",
    title:"",
    optionCount:4,
    options:["","","",""],
    optionImages:["","","",""],
    correct: defaultType==="fill" ? [""] : (isSubjectiveType(defaultType) ? null : [0]),
    includeImage:false,
    includeAudio:false,
    includeVideo:false,
    video:"",
    optionAudios:["","","",""],
    optionVideos:["","","",""],
    includeExplanation:false,
    explanation:"",
    blankAnswers: defaultType==="fill" ? [""] : []
  };
  renderWizard();
}

function updateWizardBlankHint(){
  const hint=$("wBlankHint");
  if(!hint)return;
  const title=$("wTitle")?$("wTitle").value:state.wizard.title;
  const count=countBlanks(title);
  if(count===0){
    hint.textContent=t("blankHintEmpty");
    hint.classList.remove("has-blanks");
  }else{
    hint.textContent=t("blankHint",count);
    hint.classList.add("has-blanks");
  }
}

function displayMediaValue(value){return /^data:/i.test(String(value||""))?t("uploadedFile"):String(value||"");}
function readMediaValue(el){if(!el)return "";if(el.dataset&&el.dataset.src)return el.dataset.src;return String(el.value||"").trim();}
function setMediaField(el,value){
  if(!el)return;
  const raw=String(value||"");
  if(/^data:/i.test(raw)){el.dataset.src=raw;el.value=t("uploadedFile");}
  else{delete el.dataset.src;el.value=raw;}
}
function openOptionImageEditor(index){
  const w=state.wizard;
  const current=(w.optionImages||[])[index]||"";
  openModal('<h2>'+t("optionImageTitle")+'</h2><p class="modal-tip">'+t("optionImageHint")+'</p><div class="form-group"><label>'+t("optionImageLabel")+'</label><textarea id="optImgInput" rows="6" placeholder="https://example.com/image.png">'+esc(displayMediaValue(current))+'</textarea><label class="file-label">'+t("uploadFile")+'<input type="file" accept="image/*" id="optImgFile" class="file-input"></label></div><div class="modal-actions"><button class="btn btn-danger" id="optImgRemove">'+t("removeOptionImage")+'</button><button class="btn btn-secondary" id="optImgCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="optImgSave">'+t("confirm")+'</button></div>',false);
  setMediaField($("optImgInput"),current);
  const imgFile=$("optImgFile");
  if(imgFile)imgFile.onchange=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const box=$("optImgInput");if(box){box.dataset.src=String(r.result||"");box.value=f.name;}};r.readAsDataURL(f);e.target.value="";};
  $("optImgRemove").onclick=()=>{(w.optionImages||[])[index]="";closeModal();renderWizard();};
  $("optImgCancel").onclick=()=>{closeModal();renderWizard();};
  $("optImgSave").onclick=()=>{w.optionImages=w.optionImages||[];w.optionImages[index]=readMediaValue($("optImgInput"));closeModal();renderWizard();};
}
function openOptionAudioEditor(index){
  const w=state.wizard;
  const current=(w.optionAudios||[])[index]||"";
  openModal('<h2>'+t("optionAudioTitle")+'</h2><p class="modal-tip">'+t("optionAudioHint")+'</p><div class="form-group"><label>'+t("optionAudioLabel")+'</label><textarea id="optAudInput" rows="3" placeholder="https://example.com/audio.mp3">'+esc(displayMediaValue(current))+'</textarea><label class="file-label">'+t("uploadFile")+'<input type="file" accept="audio/*" id="optAudFile" class="file-input"></label></div><div class="checkbox-row"><input type="checkbox" id="optAudAuto"'+(((w.optionAudioAuto||[])[index])?" checked":"")+'><span>'+t("autoPlay")+'</span></div><div class="form-group"><label>'+t("playLimitLabel")+'</label><input id="optAudLimit" type="number" min="0" value="'+Math.max(0,Number(((w.optionAudioLimit||[])[index])||0))+'"></div><div class="modal-actions"><button class="btn btn-danger" id="optAudRemove">'+t("removeOptionAudio")+'</button><button class="btn btn-secondary" id="optAudCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="optAudSave">'+t("confirm")+'</button></div>',false);
  const file=$("optAudFile");
  if(file)file.onchange=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const box=$("optAudInput");if(box)box.value=String(r.result||"");};r.readAsDataURL(f);e.target.value="";};
  $("optAudRemove").onclick=()=>{w.optionAudios=w.optionAudios||[];w.optionAudios[index]="";closeModal();renderWizard();};
  $("optAudCancel").onclick=()=>{closeModal();renderWizard();};
  $("optAudSave").onclick=()=>{w.optionAudios=w.optionAudios||[];w.optionAudios[index]=readMediaValue($("optAudInput"));w.optionAudioAuto=w.optionAudioAuto||[];w.optionAudioAuto[index]=$("optAudAuto").checked;w.optionAudioLimit=w.optionAudioLimit||[];w.optionAudioLimit[index]=Math.max(0,toNum($("optAudLimit").value,0));closeModal();renderWizard();};
}
function openOptionVideoEditor(index){
  const w=state.wizard;
  const current=(w.optionVideos||[])[index]||"";
  openModal('<h2>'+t("optionVideoTitle")+'</h2><p class="modal-tip">'+t("optionVideoHint")+'</p><div class="form-group"><label>'+t("optionVideoLabel")+'</label><textarea id="optVidInput" rows="3" placeholder="https://example.com/video.mp4">'+esc(displayMediaValue(current))+'</textarea><label class="file-label">'+t("uploadFile")+'<input type="file" accept="video/*" id="optVidFile" class="file-input"></label></div><div class="checkbox-row"><input type="checkbox" id="optVidAuto"'+(((w.optionVideoAuto||[])[index])?" checked":"")+'><span>'+t("autoPlay")+'</span></div><div class="form-group"><label>'+t("playLimitLabel")+'</label><input id="optVidLimit" type="number" min="0" value="'+Math.max(0,Number(((w.optionVideoLimit||[])[index])||0))+'"></div><div class="modal-actions"><button class="btn btn-danger" id="optVidRemove">'+t("removeOptionVideo")+'</button><button class="btn btn-secondary" id="optVidCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="optVidSave">'+t("confirm")+'</button></div>',false);
  const file=$("optVidFile");
  if(file)file.onchange=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const box=$("optVidInput");if(box)box.value=String(r.result||"");};r.readAsDataURL(f);e.target.value="";};
  $("optVidRemove").onclick=()=>{w.optionVideos=w.optionVideos||[];w.optionVideos[index]="";closeModal();renderWizard();};
  $("optVidCancel").onclick=()=>{closeModal();renderWizard();};
  $("optVidSave").onclick=()=>{w.optionVideos=w.optionVideos||[];w.optionVideos[index]=readMediaValue($("optVidInput"));w.optionVideoAuto=w.optionVideoAuto||[];w.optionVideoAuto[index]=$("optVidAuto").checked;w.optionVideoLimit=w.optionVideoLimit||[];w.optionVideoLimit[index]=Math.max(0,toNum($("optVidLimit").value,0));closeModal();renderWizard();};
}
function renderWizard(){
  const w=state.wizard;
  let html='<h2>'+t(w.editId?"editQuestion":"addQuestion")+'</h2>'+renderStepIndicator();
  if(w.step===1){
    html+='<h3>'+t("step1")+'</h3>';
    const typeOptions=QUESTION_TYPES.map((tp)=>'<div class="custom-select-option" data-value="'+tp+'">'+typeLabel(tp)+'</div>').join("");
    html+='<div class="form-group"><label>'+t("questionType")+'</label><div class="custom-select" id="wTypeSelect" data-value="'+w.type+'"><button type="button" class="custom-select-btn"><span class="custom-select-label">'+typeLabel(w.type)+'</span></button><div class="custom-select-menu">'+typeOptions+'</div></div></div>';
    if(w.type==="fill"){
      const blankCount=countBlanks(w.title);
      const hintText=blankCount===0?t("blankHintEmpty"):t("blankHint",blankCount);
      const hintCls=blankCount===0?"":" has-blanks";
      html+='<div class="form-group"><label>'+t("questionText")+'</label><div class="title-input-wrap"><textarea id="wTitle" rows="3" placeholder="'+t("fillTitlePlaceholder")+'">'+esc(w.title||"")+'</textarea><button type="button" class="add-blank-btn" id="wAddBlank" title="'+t("addBlankBtn")+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button></div><div class="blank-hint'+hintCls+'" id="wBlankHint">'+hintText+'</div></div>';
    }else if(isSubjectiveType(w.type)){
      html+='<div class="form-group"><label>'+t("questionText")+'</label><textarea id="wTitle" rows="6" placeholder="'+t("subjectiveTitleHint")+'">'+esc(w.title||"")+'</textarea></div>';
    }else{
      html+='<div class="form-group"><label>'+t("questionText")+'</label><textarea id="wTitle" rows="3">'+esc(w.title||"")+'</textarea></div>';
    }
    html+='<div class="checkbox-row"><input type="checkbox" id="wIncludeImage"'+(w.includeImage?" checked":"")+'><span>'+t("toggleImage")+'</span></div>';
    html+='<div class="form-group" id="wImageGroup" style="display:'+(w.includeImage?"flex":"none")+'"><label>'+t("addImage")+'</label><textarea id="wImage" placeholder="'+t("questionImageHint")+'">'+esc(w.image||"")+'</textarea><label class="file-label">'+t("uploadFile")+'<input type="file" accept="image/*" id="wImageFile" class="file-input"></label></div>';
    html+='<div class="checkbox-row"><input type="checkbox" id="wIncludeAudio"'+(w.includeAudio?" checked":"")+'><span>'+t("toggleAudio")+'</span></div>';
    html+='<div class="form-group" id="wAudioGroup" style="display:'+(w.includeAudio?"flex":"none")+'"><label>'+t("addAudio")+'</label><input id="wAudio" type="text" placeholder="'+t("audioHint")+'" value="'+esc(w.audio||"")+'"><label class="file-label">'+t("uploadFile")+'<input type="file" accept="audio/*" id="wAudioFile" class="file-input"></label><label>'+t("audioTextLabel")+'</label><textarea id="wAudioText" rows="3" placeholder="'+t("audioTextHint")+'">'+esc(w.audioText||"")+'</textarea><div class="checkbox-row"><input type="checkbox" id="wAudioAuto"'+(w.audioAuto?" checked":"")+'><span>'+t("autoPlay")+'</span></div><div class="form-group"><label>'+t("playLimitLabel")+'</label><input id="wAudioLimit" type="number" min="0" value="'+Math.max(0,Number(w.audioLimit)||0)+'"></div></div>';
    html+='<div class="checkbox-row"><input type="checkbox" id="wIncludeVideo"'+(w.includeVideo?" checked":"")+'><span>'+t("toggleVideo")+'</span></div>';
    html+='<div class="form-group" id="wVideoGroup" style="display:'+(w.includeVideo?"flex":"none")+'"><label>'+t("addVideo")+'</label><input id="wVideo" type="text" placeholder="'+t("videoHint")+'" value="'+esc(w.video||"")+'"><label class="file-label">'+t("uploadFile")+'<input type="file" accept="video/*" id="wVideoFile" class="file-input"></label><div class="checkbox-row"><input type="checkbox" id="wVideoAuto"'+(w.videoAuto?" checked":"")+'><span>'+t("autoPlay")+'</span></div><div class="form-group"><label>'+t("playLimitLabel")+'</label><input id="wVideoLimit" type="number" min="0" value="'+Math.max(0,Number(w.videoLimit)||0)+'"></div></div>';
    html+='<div class="checkbox-row"><input type="checkbox" id="wIncludeExplanation"'+(w.includeExplanation?" checked":"")+'><span>'+t("toggleExplanation")+'</span></div>';
    html+='<div class="form-group" id="wExplanationGroup" style="display:'+(w.includeExplanation?"flex":"none")+'"><label>'+t("explanationLabel")+'</label><textarea id="wExplanation" placeholder="'+t("explanationPlaceholder")+'">'+esc(w.explanation||"")+'</textarea></div>';
    html+='<div class="modal-actions"><button class="btn btn-secondary" id="wCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="wNext">'+t("next")+'</button></div>';
  }else if(w.step===2){
    html+='<h3>'+t("step2")+'</h3>';
    html+='<div class="form-row"><div class="form-group"><label>'+t("optionCount")+'</label><input id="wOptCount" type="number" min="2" max="8" value="'+w.optionCount+'"></div><button class="btn btn-secondary" id="wGen">'+t("confirm")+'</button></div>';
    html+='<div id="wOptionsBox">';
    for(let i=0;i<w.optionCount;i++){
      const letter=String.fromCharCode(65+i);
      const img=w.optionImages&&w.optionImages[i];
      const aud=w.optionAudios&&w.optionAudios[i];
      const vid=w.optionVideos&&w.optionVideos[i];
      html+='<div class="option-input-row"><div class="letter">'+letter+'</div><input type="text" id="wOpt_'+i+'" value="'+esc(w.options[i]||"")+'" placeholder="'+t("optionPlaceholder",letter)+'"><button type="button" class="opt-img-btn" data-opt="'+i+'" title="'+t("addOptionImage")+'">+</button>'+(img?'<img class="opt-img-thumb" src="'+esc(optionImageSrc(img)||img)+'" alt="">':'')+(img?'<span class="opt-img-mark">'+t("imageAdded")+'</span>':'')+'<button type="button" class="opt-aud-btn" data-opt="'+i+'" title="'+t("addOptionAudio")+'">&#9835;</button>'+(aud?'<span class="opt-aud-mark">'+t("audioAdded")+'</span>':'')+'<button type="button" class="opt-vid-btn" data-opt="'+i+'" title="'+t("addOptionVideo")+'">&#9654;</button>'+(vid?'<span class="opt-vid-mark">'+t("videoAdded")+'</span>':'')+'</div>';
    }
    html+='</div>';
    html+='<div class="modal-actions"><button class="btn btn-secondary" id="wCancel">'+t("cancel")+'</button><button class="btn btn-secondary" id="wBack">'+t("back_btn")+'</button><button class="btn btn-primary" id="wNext">'+t("next")+'</button></div>';
  }else{
    html+='<h3>'+(w.type==="fill"?t("step3Fill"):(isSubjectiveType(w.type)?t("step3Subjective"):t("step3")))+'</h3>';
    if(w.type==="multiple"){
      html+='<div class="form-group"><label>'+t("correctOptions")+'</label><div id="wCorrectBox">';
      for(let i=0;i<w.optionCount;i++){
        const letter=String.fromCharCode(65+i);
        const checked=w.correct.indexOf(i)>=0?" checked":"";
        html+='<label class="checkbox-row" style="margin-bottom:6px"><input type="checkbox" data-correct="'+i+'"'+checked+'><span>'+letter+'. '+esc(w.options[i]||"")+'</span></label>';
      }
      html+='</div></div>';
    }else if(w.type==="judge"){
      const isTrue=w.correct[0]===0;
      html+='<div class="form-group"><label>'+t("correctOption")+'</label><div class="radio-row">';
      html+='<label class="radio-option"><input type="radio" name="judgeCorrect" value="0"'+(isTrue?" checked":"")+'><span style="font-size:22px;line-height:1">'+t("trueLabel")+'</span></label>';
      html+='<label class="radio-option"><input type="radio" name="judgeCorrect" value="1"'+(!isTrue?" checked":"")+'><span style="font-size:22px;line-height:1">'+t("falseLabel")+'</span></label>';
      html+='</div></div>';
    }else if(w.type==="fill"){
      const blankCount=countBlanks(w.title);
      if(blankCount===0){
        html+='<div class="empty-state">'+t("blankRequired")+'</div>';
        html+='<div class="modal-actions"><button class="btn btn-secondary" id="wCancel">'+t("cancel")+'</button><button class="btn btn-secondary" id="wBack">'+t("back_btn")+'</button></div>';
        openModal(html,false);
        $("wCancel").onclick=()=>{renderQuestionEditorModal();};
        $("wBack").onclick=()=>{collectFillAnswers();w.step=1;renderWizard();};
        return;
      }
      if(!Array.isArray(w.blankAnswers))w.blankAnswers=[];
      while(w.blankAnswers.length<blankCount)w.blankAnswers.push("");
      w.blankAnswers=w.blankAnswers.slice(0,blankCount);
      html+='<div class="form-group"><label>'+t("fillAnswer")+'</label><div id="wBlankAnswersBox">';
      for(let i=0;i<blankCount;i++){
        html+='<div class="blank-answer-row"><span class="blank-index">'+esc(t("blankAnswerLabel",i+1))+'</span><input type="text" id="wBlank_'+i+'" value="'+esc(w.blankAnswers[i]||"")+'" placeholder="'+esc(t("blankAnswerHint"))+'"></div>';
      }
      html+='</div></div>';
    }else if(isSubjectiveType(w.type)){
      html+='<div class="subjective-note">'+t("subjectiveNoAnswer")+'</div>';
    }else{
      html+='<div class="form-group"><label>'+t("correctOption")+'</label><div class="radio-row" id="wCorrectGroup" style="flex-direction:column;gap:6px">';
      for(let i=0;i<w.optionCount;i++){
        const letter=String.fromCharCode(65+i);
        const checked=w.correct[0]===i?" checked":"";
        html+='<label class="checkbox-row" style="margin-bottom:0"><input type="radio" name="wCorrect" value="'+i+'"'+checked+'><span>'+letter+'. '+esc(w.options[i]||"")+'</span></label>';
      }
      html+='</div></div>';
    }
    html+='<div class="modal-actions"><button class="btn btn-secondary" id="wCancel">'+t("cancel")+'</button><button class="btn btn-secondary" id="wBack">'+t("back_btn")+'</button><button class="btn btn-primary" id="wSave">'+t("complete")+'</button></div>';
  }
  openModal(html,false);
  initCustomSelects();
  if($("wTypeSelect"))$("wTypeSelect").onSelect=(val)=>{
    if($("wTitle"))w.title=$("wTitle").value;
    if($("wImage"))w.image=$("wImage").value;
    
    
    if($("wExplanation"))w.explanation=$("wExplanation").value;
    const oldType=w.type;
    w.type=val;
    if(w.type==="fill"&&oldType!=="fill"){w.correct=[""];w.blankAnswers=[];}
    else if(isSubjectiveType(w.type)){w.correct=null;w.blankAnswers=[];}
    else if(w.type==="single"||w.type==="multiple"||w.type==="judge"){w.correct=[0];}
    renderWizard();
  };
  $("wCancel").onclick=()=>{renderQuestionEditorModal();};
  if(w.step===1){
    document.querySelectorAll('input[name="wType"]').forEach((radio)=>{
      radio.onchange=()=>{
        if($("wTitle"))w.title=$("wTitle").value;
        if($("wImage"))w.image=$("wImage").value;
        if($("wExplanation"))w.explanation=$("wExplanation").value;
        const oldType=w.type;
        w.type=radio.value;
        if(w.type==="fill"&&oldType!=="fill"){w.correct=[""];w.blankAnswers=[];}
        else if(isSubjectiveType(w.type)){w.correct=null;w.blankAnswers=[];}
        else if(w.type==="single"||w.type==="multiple"){w.correct=[0];}
        else if(w.type==="judge"){w.correct=[0];}
        renderWizard();
      };
    });
    if($("wAddBlank")){
      $("wAddBlank").onclick=()=>{
        const input=$("wTitle");
        const start=input.selectionStart==null?input.value.length:input.selectionStart;
        const end=input.selectionEnd==null?input.value.length:input.selectionEnd;
        const val=input.value;
        const label="_____";
        const newVal=val.slice(0,start)+label+val.slice(end);
        input.value=newVal;
        const newPos=start+label.length;
        input.selectionStart=newPos;
        input.selectionEnd=newPos;
        input.focus();
        w.title=newVal;
        updateWizardBlankHint();
      };
      const titleInput=$("wTitle");
      titleInput.addEventListener("input",()=>{updateWizardBlankHint();});
    }
    $("wIncludeImage").onchange=(e)=>{$("wImageGroup").style.display=e.target.checked?"flex":"none";w.includeImage=e.target.checked;};
    $("wIncludeAudio").onchange=(e)=>{$("wAudioGroup").style.display=e.target.checked?"flex":"none";w.includeAudio=e.target.checked;};
    $("wIncludeVideo").onchange=(e)=>{$("wVideoGroup").style.display=e.target.checked?"flex":"none";w.includeVideo=e.target.checked;};
    $("wIncludeExplanation").onchange=(e)=>{$("wExplanationGroup").style.display=e.target.checked?"flex":"none";w.includeExplanation=e.target.checked;};
    const bindUpload=(inputId,targetId)=>{const el=$(inputId);if(el)el.onchange=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const target=$(targetId);if(target){target.dataset.src=String(r.result||"");target.value=f.name;target.classList.add("has-file");}};r.readAsDataURL(f);e.target.value="";};};
    bindUpload("wImageFile","wImage");bindUpload("wAudioFile","wAudio");bindUpload("wVideoFile","wVideo");
    setMediaField($("wImage"),w.image);setMediaField($("wAudio"),w.audio);setMediaField($("wVideo"),w.video);
    const titleEl=$("wTitle");if(titleEl)setTimeout(()=>titleEl.focus(),50);
    $("wNext").onclick=()=>{
      const title=$("wTitle").value.trim();
      if(!title){showToast(t("titleRequired"),"warn");return;}
      w.title=title;
      w.image=w.includeImage?readMediaValue($("wImage")):"";
      w.audio=w.includeAudio?$("wAudio").value.trim():"";
      w.audioText=w.includeAudio?$("wAudioText").value.trim():"";
      w.video=w.includeVideo?readMediaValue($("wVideo")):"";
      w.audio=w.includeAudio?readMediaValue($("wAudio")):"";
      w.audioAuto=w.includeAudio?$("wAudioAuto").checked:false;
      w.audioLimit=w.includeAudio?Math.max(0,toNum($("wAudioLimit").value,0)):0;
      w.videoAuto=w.includeVideo?$("wVideoAuto").checked:false;
      w.videoLimit=w.includeVideo?Math.max(0,toNum($("wVideoLimit").value,0)):0;

      w.explanation=w.includeExplanation?$("wExplanation").value.trim():"";
      if(w.type==="single"||w.type==="multiple"){
        if(w.options.length<w.optionCount)w.options=Array.from({length:w.optionCount},(_,i)=>w.options[i]||"");
        w.step=2;
      }else if(w.type==="fill"){
        const blankCount=countBlanks(w.title);
        if(blankCount===0){showToast(t("blankRequired"),"warn");return;}
        if(!Array.isArray(w.blankAnswers))w.blankAnswers=[];
        while(w.blankAnswers.length<blankCount)w.blankAnswers.push("");
        w.blankAnswers=w.blankAnswers.slice(0,blankCount);
        w.step=3;
      }else{
        w.step=3;
      }
      renderWizard();
    };
  }else if(w.step===2){
    $("wGen").onclick=()=>{
      const count=Math.max(2,Math.min(8,toNum($("wOptCount").value,4)));
      w.optionCount=count;
      const newOptions=[];
      for(let i=0;i<count;i++){const prev=$("wOpt_"+i);newOptions.push(prev?prev.value:(w.options[i]||""));}
      w.options=newOptions;
      w.optionImages=w.optionImages||[];
      w.optionImages=w.optionImages.slice(0,count);
      while(w.optionImages.length<count)w.optionImages.push("");
      w.optionAudios=w.optionAudios||[];
      w.optionAudios=Array.from({length:count},(_,i)=>w.optionAudios[i]||"");
      w.optionVideos=w.optionVideos||[];
      w.optionVideos=Array.from({length:count},(_,i)=>w.optionVideos[i]||"");
      if(Array.isArray(w.correct)){
        w.correct=w.correct.filter((i)=>i<count);
        if(w.correct.length===0)w.correct=[0];
      }
      renderWizard();
    };
    $("wBack").onclick=()=>{collectOptions();w.step=1;renderWizard();};
    document.querySelectorAll(".opt-img-btn").forEach((btn)=>btn.onclick=()=>{collectOptions();openOptionImageEditor(Number(btn.dataset.opt));});
    document.querySelectorAll(".opt-aud-btn").forEach((btn)=>btn.onclick=()=>{collectOptions();openOptionAudioEditor(Number(btn.dataset.opt));});
    document.querySelectorAll(".opt-vid-btn").forEach((btn)=>btn.onclick=()=>{collectOptions();openOptionVideoEditor(Number(btn.dataset.opt));});
    $("wNext").onclick=()=>{
      collectOptions();
      for(let i=0;i<w.optionCount;i++){
        if(!w.options[i]||!w.options[i].trim()){showToast(t("optionRequired",String.fromCharCode(65+i)),"warn");return;}
      }
      w.step=3;renderWizard();
    };
  }else{
    if(w.type==="multiple"){
      document.querySelectorAll("[data-correct]").forEach((cb)=>{
        cb.onchange=()=>{
          const arr=[];
          document.querySelectorAll("[data-correct]").forEach((c)=>{if(c.checked)arr.push(Number(c.dataset.correct));});
          w.correct=arr.sort((a,b)=>a-b);
        };
      });
    }else if(w.type==="judge"){
      document.querySelectorAll('input[name="judgeCorrect"]').forEach((r)=>{
        r.onchange=()=>{
          const checked=document.querySelector('input[name="judgeCorrect"]:checked');
          if(checked)w.correct=[Number(checked.value)];
        };
      });
    }else if(w.type==="fill"){
      const blankCount=countBlanks(w.title);
      for(let i=0;i<blankCount;i++){
        const el=$("wBlank_"+i);
        if(el){el.oninput=(e)=>{w.blankAnswers[i]=e.target.value;};}
      }
    }
    $("wBack").onclick=()=>{
      collectOptions();
      if(w.type==="single"||w.type==="multiple"){w.step=2;}
      else{w.step=1;}
      renderWizard();
    };
    $("wSave").onclick=()=>{
      collectOptions();
      let finalCorrect;
      if(isSubjectiveType(w.type)){
        finalCorrect=null;
      }else if(w.type==="multiple"){
        const arr=[];
        document.querySelectorAll("[data-correct]").forEach((c)=>{if(c.checked)arr.push(Number(c.dataset.correct));});
        if(arr.length===0){showToast(t("correctOptions"),"warn");return;}
        finalCorrect=arr.sort((a,b)=>a-b);
      }else if(w.type==="judge"){
        const checked=document.querySelector('input[name="judgeCorrect"]:checked');
        if(!checked){showToast(t("correctOption"),"warn");return;}
        finalCorrect=Number(checked.value);
      }else if(w.type==="fill"){
        const blankCount=countBlanks(w.title);
        if(blankCount===0){showToast(t("blankRequired"),"warn");return;}
        const answers=[];
        for(let i=0;i<blankCount;i++){
          const el=$("wBlank_"+i);
          const val=el?el.value.trim():"";
          if(!val){showToast(t("blankAnswerRequired",i+1),"warn");return;}
          answers.push(val);
        }
        finalCorrect=answers;
      }else{
        const checked=document.querySelector('input[name="wCorrect"]:checked');
        finalCorrect=checked?parseInt(checked.value):0;
      }
      const optionsToSave=(w.type==="single"||w.type==="multiple")?w.options.slice():[];
      const questionData={
        type:w.type,
        title:w.type==="fill"?normalizeFillTitle(w.title):w.title,
        image:w.image||"",
        audio:w.audio||"",
        audioText:w.audioText||"",
        video:w.video||"",
        options:optionsToSave,
        optionImages:(w.type==="single"||w.type==="multiple")?(w.optionImages||[]).slice(0,optionsToSave.length):[],
        optionAudios:(w.type==="single"||w.type==="multiple")?(w.optionAudios||[]).slice(0,optionsToSave.length):[],
        optionVideos:(w.type==="single"||w.type==="multiple")?(w.optionVideos||[]).slice(0,optionsToSave.length):[],
        audioAuto:!!w.audioAuto,
        audioLimit:Math.max(0,Number(w.audioLimit)||0),
        videoAuto:!!w.videoAuto,
        videoLimit:Math.max(0,Number(w.videoLimit)||0),
        optionAudioAuto:(w.type==="single"||w.type==="multiple")?(w.optionAudioAuto||[]).slice(0,optionsToSave.length):[],
        optionAudioLimit:(w.type==="single"||w.type==="multiple")?(w.optionAudioLimit||[]).slice(0,optionsToSave.length):[],
        optionVideoAuto:(w.type==="single"||w.type==="multiple")?(w.optionVideoAuto||[]).slice(0,optionsToSave.length):[],
        optionVideoLimit:(w.type==="single"||w.type==="multiple")?(w.optionVideoLimit||[]).slice(0,optionsToSave.length):[],
        correct:finalCorrect,
        explanation:w.includeExplanation?(w.explanation||""):""
      };
      if(w.editId){
        const idx=state.appData.questions.findIndex((q)=>q._id===w.editId);
        if(idx>=0)state.appData.questions[idx]=Object.assign({},state.appData.questions[idx],questionData,{_id:w.editId});
      }else{
        state.appData.questions.push(Object.assign({_id:newId()},questionData));
      }
      markDirty();
      showToast(t(w.editId?"questionUpdated":"questionAdded"),"success");
      renderQuestionEditorModal();
      updateStats();
    };
  }
}

function collectOptions(){
  const newOptions=[];
  for(let i=0;i<state.wizard.optionCount;i++){
    const el=$("wOpt_"+i);
    if(el)newOptions.push(el.value);
    else newOptions.push(state.wizard.options[i]||"");
  }
  state.wizard.options=newOptions;
}

function collectFillAnswers(){
  const blankCount=countBlanks(state.wizard.title);
  const answers=[];
  for(let i=0;i<blankCount;i++){
    const el=$("wBlank_"+i);
    if(el)answers.push(el.value);
    else answers.push((state.wizard.blankAnswers&&state.wizard.blankAnswers[i])||"");
  }
  state.wizard.blankAnswers=answers;
}

function openUserForm(user){
  const editing=!!user;
  let genderRadios="";
  const genderOpts=[{v:"male",l:t("male")},{v:"female",l:t("female")},{v:"other",l:t("other")}];
  const currentGender=editing?(user.gender||"other"):"male";
  genderOpts.forEach((g)=>{
    const checked=g.v===currentGender?" checked":"";
    genderRadios+='<label class="radio-option"><input type="radio" name="uGender" value="'+g.v+'"'+checked+'><span>'+g.l+'</span></label>';
  });
  const uidField=editing?'<div class="form-group"><label>'+t("uid")+'</label><input id="uUid" value="'+esc(user.uid||"")+'"></div>':'';
  openModal('<h2>'+t(editing?"editUser":"addUser")+'</h2><div class="form-group"><label>'+t("userName")+'</label><input id="uName" value="'+esc(editing?user.name:"")+'"></div>'+uidField+'<div class="form-group"><label>'+t("gender")+'</label><div class="radio-row" id="uGenderGroup">'+genderRadios+'</div></div><div class="modal-actions"><button class="btn btn-secondary" id="uCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="uSave">'+t("complete")+'</button></div>',false);
  setTimeout(()=>{const el=$("uName");if(el)el.focus();},50);
  $("uCancel").onclick=()=>{renderUserEditorModal();};
  $("uSave").onclick=()=>{
    const name=$("uName").value.trim();
    const genderEl=document.querySelector('input[name="uGender"]:checked');
    const gender=genderEl?genderEl.value:"other";
    if(!name){showToast(t("nameRequired"),"warn");return;}
    const list=state.appData.users;
    if(editing){
      const uid=($("uUid").value||"").trim();
      if(!uid){showToast(t("uidRequired"),"warn");return;}
      if(list.some((u)=>u._id!==user._id&&u.uid===uid)){showToast(t("uidDuplicate"),"warn");return;}
      const verifyCode=needsVerifyCode(uid)?generateVerifyCode(uid):"";
      const item=list.find((u)=>u._id===user._id);
      if(item){item.name=name;item.gender=gender;item.uid=uid;item.verifyCode=verifyCode;}
      markDirty();
      showToast(t("userUpdated"),"success");
      renderUserEditorModal();
      updateStats();
      return;
    }
    const uidLen=state.appData.settings.uidLength;
    let uid=generateUID(list.length+1,gender,uidLen);
    let attempts=0;
    while(list.some((u)=>u.uid===uid)&&attempts<10){
      uid=generateUID(list.length+1+attempts,gender,uidLen);
      attempts++;
    }
    if(list.some((u)=>u.uid===uid)){showToast(t("uidDuplicate"),"warn");return;}
    const verifyCode=needsVerifyCode(uid)?generateVerifyCode(uid):"";
    state.appData.users.push({_id:newId(),name,gender,uid,verifyCode});
    markDirty();
    showToast(t("userAdded"),"success");
    renderUserEditorModal();
    updateStats();
  };
}

function openAdminSettings(){
  const s=state.appData.settings;
  let startMode=s.examStartTime?"custom":"";
  let startCustom=s.examStartTime?normalizeDateTime(s.examStartTime):"";
  let uidRadios="";
  UID_LENGTH_OPTIONS.forEach((n)=>{
    let label;
    if(n===9)label=t("uidLength9");
    else if(n===18)label=t("uidLength18");
    else label=t("uidLength32");
    const checked=(s.uidLength===n)?" checked":"";
    uidRadios+='<label class="radio-option"><input type="radio" name="uidLen" value="'+n+'"'+checked+'><span>'+label+'</span></label>';
  });
  const presetValues=[15,30,45,60,90,120,180,0];
  let presets="";
  presetValues.forEach((v)=>{
    const label=v===0?t("examDurationUnlimited"):v+" "+t("minutes");
    const active=(s.examDuration===v)?" active":"";
    presets+='<button type="button" class="duration-preset'+active+'" data-val="'+v+'">'+label+'</button>';
  });
  let startModeRadios="";
  [{v:"",l:t("startModeUnlimited")},{v:"custom",l:t("startModeCustom")}].forEach((m)=>{
    const checked=startMode===m.v?" checked":"";
    startModeRadios+='<label class="radio-option"><input type="radio" name="asStartMode" value="'+m.v+'"'+checked+'><span>'+m.l+'</span></label>';
  });
  const durVal=s.examDuration>0?s.examDuration:"";
  const noticeText=s.noticeText||"";
  const audioTestText=s.audioTestText||"";

  const qCountVal=s.examQuestionCount||0;
  const _q=s.typeQuotas||{};
  const quotaSingleVal=Math.max(0,toNum(_q.single,0));
  const quotaMultipleVal=Math.max(0,toNum(_q.multiple,0));
  const quotaJudgeVal=Math.max(0,toNum(_q.judge,0));
  const quotaFillVal=Math.max(0,toNum(_q.fill,0));
  const quotaShortVal=Math.max(0,toNum(_q.short,0));
  const examTitle=s.examTitle||"";
  const examSubtitle=s.examSubtitle||"";
  const customGroupDisplay=startMode==="custom"?"flex":"none";
  const tabs=[["basic",t("basicSettings")],["exam",t("examSettings")],["types",t("typeQuotasSection")],["cloud",t("cloudSettings")],["audio",t("audioSettings")],["features",t("featureSettings")]];
  if(state.quiz.active)tabs.splice(1,0,["questions",t("qListTitle")]);
  const tabHtml=tabs.map((item,idx)=>'<button type="button" class="settings-tab'+(idx===0?" active":"")+'" data-pane="'+item[0]+'">'+esc(item[1])+'</button>').join("");
  let panes="";
  panes+='<div class="settings-pane active" data-pane="basic"><div class="settings-grid"><div class="form-group"><label>'+t("adminName")+'</label><input id="asName" value="'+esc(state.appData.admin.name)+'" placeholder="'+t("adminNameHint")+'"></div><div class="form-group"><label>'+t("subject")+'</label><input id="asSubject" value="'+esc(s.subject||"")+'" placeholder="'+t("subjectPlaceholder")+'"></div><div class="form-group"><label>'+t("examTitleLabel")+'</label><input id="asExamTitle" value="'+esc(examTitle)+'" placeholder="'+t("examTitlePlaceholder")+'"></div><div class="form-group"><label>'+t("examSubtitleLabel")+'</label><input id="asExamSubtitle" value="'+esc(examSubtitle)+'" placeholder="'+t("examSubtitlePlaceholder")+'"></div></div><button class="btn btn-secondary btn-lg" id="asChangePwd" style="align-self:flex-start">'+t("changePassword")+'</button><button class="btn btn-secondary btn-lg" id="asExportZip" style="align-self:flex-start">'+t("exportZip")+'</button><button class="btn btn-danger btn-lg" id="asClearLocal" style="align-self:flex-start">'+t("clearLocalData")+'</button></div>';
  panes+='<div class="settings-pane" data-pane="exam"><div class="form-group"><label>'+t("examStartMode")+'</label><div class="radio-row" id="asStartModeGroup">'+startModeRadios+'</div></div><div class="form-group" id="asStartCustomGroup" style="display:'+customGroupDisplay+'"><label>'+t("examStartMode")+'</label><input id="asStartCustom" type="datetime-local" value="'+(startCustom||"")+'"><div class="form-hint">'+t("examStartHint")+'</div></div><div class="settings-grid"><div class="form-group"><label>'+t("examDuration")+'</label><input id="asDuration" type="number" min="0" value="'+durVal+'" placeholder="'+t("examDurationUnlimited")+'"><div class="duration-preset-row">'+presets+'</div></div><div class="form-group"><label>'+t("totalScore")+'</label><input id="asTotalScore" type="number" min="1" value="'+s.totalScore+'"></div><div class="form-group"><label>'+t("examQuestionCount")+'</label><input id="asQCount" type="number" min="0" value="'+qCountVal+'" placeholder="'+t("examQuestionCountHint")+'"></div></div><div class="form-group"><label>'+t("uidSettings")+'</label><div class="radio-row">'+uidRadios+'</div></div></div>';
  panes+='<div class="settings-pane" data-pane="types"><div class="settings-grid"><div class="form-group"><label>'+t("quotaSingle")+'</label><input id="asQuotaSingle" type="number" min="0" value="'+quotaSingleVal+'" placeholder="0"></div><div class="form-group"><label>'+t("quotaMultiple")+'</label><input id="asQuotaMultiple" type="number" min="0" value="'+quotaMultipleVal+'" placeholder="0"></div><div class="form-group"><label>'+t("quotaJudge")+'</label><input id="asQuotaJudge" type="number" min="0" value="'+quotaJudgeVal+'" placeholder="0"></div><div class="form-group"><label>'+t("quotaFill")+'</label><input id="asQuotaFill" type="number" min="0" value="'+quotaFillVal+'" placeholder="0"></div><div class="form-group"><label>'+t("quotaShort")+'</label><input id="asQuotaShort" type="number" min="0" value="'+quotaShortVal+'" placeholder="0"></div></div><p class="form-hint">'+t("quotaHint")+'</p><div class="form-group"><label>'+t("qListTitle")+'</label><div class="settings-grid">'+["single","multiple","judge","fill","short"].map((tp)=>'<div class="form-group"><label>'+typeLabel(tp)+'</label><input id="asGroup_'+tp+'" value="'+esc(((s.questionGroups||{})[tp])||typeLabel(tp))+'"></div>').join("")+'</div></div></div>';
  panes+='<div class="settings-pane" data-pane="cloud"><div class="checkbox-row"><input type="checkbox" id="asEnableCloud"'+(s.enableCloud?" checked":"")+'><span>'+t("enableCloud")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asEnableGithub"'+(s.enableGithub?" checked":"")+'><span>'+t("enableGithub")+'</span></div><div class="form-group"><label>'+t("cloudCustomUrl")+'</label><input id="asCloudUrl" value="'+esc(s.cloudUrl||"")+'" placeholder="https://example.com/data.js"></div><div class="form-hint">'+t("githubDisabledHint")+'</div><div class="settings-grid"><div class="form-group"><label>'+t("githubToken")+'</label><div class="settings-inline"><input id="asGithubToken" type="password" value="'+esc(s.githubToken||"")+'"><button type="button" class="btn btn-secondary btn-sm" id="asGetToken">'+t("getToken")+'</button></div></div><div class="form-group"><label>'+t("githubBranch")+'</label><input id="asGithubBranch" value="'+esc(s.githubBranch||"main")+'"></div><div class="form-group"><label>'+t("githubOwner")+'</label><input id="asGithubOwner" value="'+esc(s.githubOwner||"")+'"></div><div class="form-group"><label>'+t("githubRepo")+'</label><input id="asGithubRepo" value="'+esc(s.githubRepo||"")+'"></div><div class="form-group"><label>'+t("githubPath")+'</label><input id="asGithubPath" value="'+esc(s.githubPath||"exam-system")+'"></div></div><div class="checkbox-row"><input type="checkbox" id="asGithubRetake"'+(s.githubAllowRetake!==false?" checked":"")+'><span>'+t("githubAllowRetake")+'</span></div><div class="settings-actions"><button class="btn btn-primary btn-lg" id="asGithubGrade">'+t("openGrader")+'</button><button class="btn btn-secondary btn-lg" id="asGithubUploadAll">'+t("uploadAllArchives")+'</button></div><div class="form-hint">'+t("graderOpenHint")+'</div></div>';
  panes+='<div class="settings-pane" data-pane="audio"><div class="checkbox-row"><input type="checkbox" id="asEnableAudio"'+(s.enableAudio?" checked":"")+'><span>'+t("enableAudio")+'</span></div><div class="form-group"><label>'+t("audioTestText")+'</label><textarea id="asAudioTest" rows="4" placeholder="'+t("audioTestTextHint")+'">'+esc(audioTestText)+'</textarea><div class="form-hint">'+t("audioTestTextHint")+'</div></div><div class="settings-actions"><button class="btn btn-secondary btn-lg" id="asAudioPreview">'+t("audioTestPlay")+'</button></div></div>';
  panes+='<div class="settings-pane" data-pane="features"><div class="settings-grid"><div class="checkbox-row"><input type="checkbox" id="asAllowGuest"'+(s.allowGuest?" checked":"")+'><span>'+t("allowGuest")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asDisableCustom"'+(s.disableCustom?" checked":"")+'><span>'+t("disableCustom")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asRequireAll"'+(s.requireAll?" checked":"")+'><span>'+t("requireAll")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asShowAnswer"'+(s.showAnswer?" checked":"")+'><span>'+t("showAnswer")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asRandomQuestions"'+(s.randomQuestions?" checked":"")+'><span>'+t("randomQuestions")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asRandomOptions"'+(s.randomOptions?" checked":"")+'><span>'+t("randomOptions")+'</span></div><div class="checkbox-row"><input type="checkbox" id="asAllowStudentExport"'+(s.allowStudentExport?" checked":"")+'><span>'+t("allowStudentExport")+'</span></div></div></div>';
  if(state.quiz.active){
    let qset='<div class="q-set-list">';
    state.quiz.questions.forEach((q,i)=>{
      qset+='<div class="q-set-row" data-i="'+i+'"><span class="q-set-no">'+(i+1)+'</span><input class="q-set-group" placeholder="'+t("qGroupLabel")+'" value="'+esc(q.group||"")+'"><input class="q-set-score" type="number" min="0" placeholder="'+t("qScoreLabel")+'" value="'+(q.score||"")+'"><label class="q-set-req"><input type="checkbox" '+(q.required?"checked":"")+'>'+t("qRequiredLabel")+'</label></div>';
    });
    qset+='</div><button class="btn btn-secondary btn-lg" id="qSetSave">'+t("save")+'</button>';
    panes+='<div class="settings-pane" data-pane="questions">'+questionPickerHtml()+qset+'</div>';
  }
  openModal('<h2>'+t("adminSettings")+'</h2><div class="settings-tabs" id="settingsTabs">'+tabHtml+'</div>'+panes+'<div class="modal-actions"><button class="btn btn-secondary" id="asCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="asSave">'+t("complete")+'</button></div>',false);
  $("modalContent").classList.add("settings-modal");
  document.querySelectorAll(".settings-tab").forEach((tab)=>{
    tab.onclick=()=>{
      document.querySelectorAll(".settings-tab").forEach((b)=>b.classList.toggle("active",b===tab));
      document.querySelectorAll(".settings-pane").forEach((p)=>p.classList.toggle("active",p.dataset.pane===tab.dataset.pane));
    };
  });
  $("asChangePwd").onclick=()=>openChangePassword();
  document.querySelectorAll("#modalContent .q-pick-item").forEach((btn)=>btn.onclick=()=>{closeModal();goToQuestion(Number(btn.dataset.q));});
  const qSetSave=$("qSetSave");
  if(qSetSave){
    qSetSave.onclick=()=>{
      document.querySelectorAll("#modalContent .q-set-row").forEach((row)=>{
        const i=Number(row.dataset.i);
        const q=state.quiz.questions[i];
        if(!q)return;
        const g=row.querySelector(".q-set-group");
        const s=row.querySelector(".q-set-score");
        q.group=g?g.value.trim():"";
        q.score=s?Math.max(0,toNum(s.value,0)):0;
        const c=row.querySelector("input[type=checkbox]");
        q.required=!!(c&&c.checked);
        const meta=state.appData.questions.find((x)=>x._id===q._id);
        if(meta){meta.group=q.group;meta.score=q.score;meta.required=q.required;}
      });
      markDirty();
      showToast(t("adminSettingsSaved"),"success");
      closeModal();
      updateQuizUI();
    };
  }
  $("asExportZip").onclick=()=>openExportModal();
  const audioPreviewBtn=$("asAudioPreview");
  if(audioPreviewBtn){
    audioPreviewBtn.onclick=()=>{
      if(audioPreviewBtn.dataset.playing==="1"){stopSpeech();audioPreviewBtn.dataset.playing="";audioPreviewBtn.textContent=t("audioTestPlay");return;}
      const box=$("asAudioTest");
      const text=(box&&box.value.trim())||getAudioTestText();
      audioPreviewBtn.dataset.playing="1";
      audioPreviewBtn.textContent=t("audioStop");
      playSpeech(text,()=>{audioPreviewBtn.dataset.playing="";audioPreviewBtn.textContent=t("audioTestPlay");});
    };
  }
  const saveGithubFields=()=>{
    state.appData.settings.enableGithub=$("asEnableGithub").checked;
    state.appData.settings.githubToken=$("asGithubToken").value.trim();
    state.appData.settings.githubOwner=$("asGithubOwner").value.trim();
    state.appData.settings.githubRepo=$("asGithubRepo").value.trim();
    state.appData.settings.githubBranch=$("asGithubBranch").value.trim()||"main";
    state.appData.settings.githubPath=$("asGithubPath").value.trim()||"exam-system";
    state.appData.settings.githubAllowRetake=$("asGithubRetake").checked;
    markDirty();
  };
  const syncGithubButtons=()=>{
    const enabled=!!($("asEnableGithub").checked&&$("asGithubToken").value.trim()&&$("asGithubOwner").value.trim()&&$("asGithubRepo").value.trim());
    $("asGithubUploadAll").disabled=!enabled;
  };
  ["asEnableGithub","asGithubToken","asGithubOwner","asGithubRepo"].forEach((id)=>{const el=$(id);if(el){el.oninput=syncGithubButtons;el.onchange=syncGithubButtons;}});
  syncGithubButtons();
  $("asGithubGrade").onclick=()=>{
    saveGithubFields();
    closeModal();
    openGraderWindow();
  };
  $("asGithubUploadAll").onclick=()=>{
    saveGithubFields();
    uploadAllArchivesToGithub();
  };
  $("asClearLocal").onclick=clearLocalData;
  $("asGetToken").onclick=()=>window.open("https://github.com/settings/tokens?type=beta","_blank");
  document.querySelectorAll(".duration-preset").forEach((btn)=>{
    btn.onclick=()=>{
      document.querySelectorAll(".duration-preset").forEach((b)=>b.classList.remove("active"));
      btn.classList.add("active");
      const v=parseInt(btn.dataset.val);
      $("asDuration").value=v>0?v:"";
    };
  });
  document.querySelectorAll('input[name="asStartMode"]').forEach((radio)=>{
    radio.onchange=()=>{
      const group=$("asStartCustomGroup");
      if(radio.value==="custom"){group.style.display="flex";setTimeout(()=>{const el=$("asStartCustom");if(el)el.focus();},50);}
      else{group.style.display="none";}
    };
  });
  $("asCancel").onclick=()=>{closeModal();};
  $("asSave").onclick=()=>{
    const name=$("asName").value.trim()||"Administrator";
    const subject=$("asSubject").value.trim();
    const title=$("asExamTitle").value.trim();
    const subtitle=$("asExamSubtitle").value.trim();
    const totalScore=toNum($("asTotalScore").value,0);
    if(!totalScore||totalScore<=0){showToast(t("totalScoreInvalid"),"warn");return;}
    const qCount=Math.max(0,toNum($("asQCount").value,0));
    const modeEl=document.querySelector('input[name="asStartMode"]:checked');
    const mode=modeEl?modeEl.value:"";
    let startTime="";
    if(mode==="custom"){
      startTime=$("asStartCustom").value||"";
      if(!startTime){showToast(t("startTimeRequired"),"warn");return;}
    }
    const uidRadio=document.querySelector('input[name="uidLen"]:checked');
    const uidLen=uidRadio?parseInt(uidRadio.value):18;
    const oldUidLen=state.appData.settings.uidLength;
    const durValInput=$("asDuration").value;
    const dur=durValInput?toNum(durValInput,0):0;
    const audioTestTextVal=$("asAudioTest").value;
  
    const applySettings=()=>{
      state.appData.admin.name=name;
      state.appData.settings.examStartTime=startTime;
      state.appData.settings.examDuration=dur;
      state.appData.settings.totalScore=totalScore;
      state.appData.settings.examQuestionCount=qCount;
      state.appData.settings.typeQuotas={single:Math.max(0,toNum($("asQuotaSingle").value,0)),multiple:Math.max(0,toNum($("asQuotaMultiple").value,0)),judge:Math.max(0,toNum($("asQuotaJudge").value,0)),fill:Math.max(0,toNum($("asQuotaFill").value,0)),short:Math.max(0,toNum($("asQuotaShort").value,0))};
      state.appData.settings.uidLength=uidLen;
      state.appData.settings.subject=subject;
      state.appData.settings.examTitle=title;
      state.appData.settings.examSubtitle=subtitle;
      state.appData.settings.audioTestText=audioTestTextVal;
      state.appData.settings.questionGroups={single:$("asGroup_single").value.trim()||typeLabel("single"),multiple:$("asGroup_multiple").value.trim()||typeLabel("multiple"),judge:$("asGroup_judge").value.trim()||typeLabel("judge"),fill:$("asGroup_fill").value.trim()||typeLabel("fill"),short:$("asGroup_short").value.trim()||typeLabel("short")};
      state.appData.settings.enableAudio=$("asEnableAudio").checked;

      state.appData.settings.allowGuest=$("asAllowGuest").checked;
      state.appData.settings.disableCustom=$("asDisableCustom").checked;
      state.appData.settings.requireAll=$("asRequireAll").checked;
      state.appData.settings.showAnswer=$("asShowAnswer").checked;
      state.appData.settings.randomQuestions=$("asRandomQuestions").checked;
      state.appData.settings.randomOptions=$("asRandomOptions").checked;
      state.appData.settings.allowStudentExport=$("asAllowStudentExport").checked;

      state.appData.settings.enableCloud=$("asEnableCloud").checked;
      state.appData.settings.cloudUrl=$("asCloudUrl").value.trim();
      state.appData.settings.enableGithub=$("asEnableGithub").checked;
      state.appData.settings.githubToken=$("asGithubToken").value.trim();
      
      state.appData.settings.githubOwner=$("asGithubOwner").value.trim();
      state.appData.settings.githubRepo=$("asGithubRepo").value.trim();
      state.appData.settings.githubBranch=$("asGithubBranch").value.trim()||"main";
      state.appData.settings.githubPath=$("asGithubPath").value.trim()||"exam-system";
      state.appData.settings.githubAllowRetake=$("asGithubRetake").checked;
      markDirty();
      showToast(t("adminSettingsSaved"),"success");
      closeModal();
      updateRoleUI();
      updateStats();
      applyLang();
    };
    if(uidLen!==oldUidLen&&state.appData.users.length>0){
      confirmDialog(t("uidSettings"),t("uidChangedConfirm"),t("confirm"),t("cancel"),()=>{
        state.appData.users.forEach((u,i)=>{
          const newUid=generateUID(i+1,u.gender,uidLen);
          u.uid=newUid;
          u.verifyCode=needsVerifyCode(newUid)?generateVerifyCode(newUid):"";
        });
        applySettings();
        showToast(t("uidChangedWarn"),"success");
      });
    }else{
      applySettings();
    }
  };
}
function openChangePassword(){
  openModal('<h2>'+t("changePassword")+'</h2><div class="form-group"><label>'+t("oldPassword")+'</label><input id="cpOld" type="password" autocomplete="current-password"></div><div class="form-group"><label>'+t("newPassword")+'</label><input id="cpNew" type="password" autocomplete="new-password" placeholder="'+t("passwordHint")+'"></div><div class="form-group"><label>'+t("confirmPassword")+'</label><input id="cpConfirm" type="password" autocomplete="new-password"></div><div class="modal-actions"><button class="btn btn-secondary" id="cpCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="cpSave">'+t("complete")+'</button></div>',false);
  setTimeout(()=>{const el=$("cpOld");if(el)el.focus();},50);
  $("cpCancel").onclick=()=>openAdminSettings();
  $("cpSave").onclick=()=>{
    const oldPwd=$("cpOld").value;
    const newPwd=$("cpNew").value;
    const confirmPwd=$("cpConfirm").value;
    if(oldPwd!==state.appData.admin.password){showToast(t("oldPasswordWrong"),"warn");return;}
    if(newPwd!==confirmPwd){showToast(t("passwordMismatch"),"warn");return;}
    if(newPwd.length<4){showToast(t("passwordTooShort"),"warn");return;}
    state.appData.admin.password=newPwd;
    markDirty();
    showToast(t("passwordChanged"),"success");
    openAdminSettings();
  };
}

function optionImageSrc(text){
  const s=String(text==null?"":text).trim();
  if(/^data:image\//i.test(s))return s;
  if(/^<svg[\s\S]*<\/svg>$/i.test(s))return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
  const m=s.match(/(?:^|\s)((?:https?:\/\/|data:image\/)?[^\s<>"']+\.(png|jpe?g|gif|webp|svg)(\?[^\s]*)?)$/i);
  if(m)return m[1];
  return "";
}
function optionContentHtml(text,image){
  const src=optionImageSrc(image||"")||optionImageSrc(text);
  let html="";
  if(text&&!optionImageSrc(text))html+='<div class="option-text">'+esc(text)+'</div>';
  if(src)html+='<img class="option-image" loading="lazy" decoding="async" src="'+esc(src)+'" alt="">';
  return html||'<div class="option-text">'+esc(text)+'</div>';
}
const memoryStore=new Map();
function memoryGet(key){return memoryStore.has(key)?memoryStore.get(key):null;}
function memorySet(key,value){memoryStore.set(key,String(value));}
function memoryRemove(key){memoryStore.delete(key);}
function getStoredJson(key,fallback){
  try{const value=memoryGet(key);return value==null?fallback:JSON.parse(value);}catch(e){return fallback;}
}
function setStoredJson(key,value){
  try{memorySet(key,JSON.stringify(value));}catch(e){}
}
function clearLocalData(){
  confirmDialog(t("clearLocalTitle"),t("clearLocalDesc"),t("confirm"),t("cancel"),()=>{
    memoryStore.clear();
    state.cloudToken="";
    try{
      ["examAIConfig","examGithubToken","examCloudUrl","examArchiveRecords","audioConfirmedUsers"].forEach((key)=>{localStorage.removeItem(key);sessionStorage.removeItem(key);});
      Object.keys(localStorage).forEach((key)=>{if(key.indexOf("examLog:")===0||key.indexOf("examGithubUploaded:")===0)localStorage.removeItem(key);});
      Object.keys(sessionStorage).forEach((key)=>{if(key.indexOf("examLog:")===0||key.indexOf("examGithubUploaded:")===0)sessionStorage.removeItem(key);});
      sessionStorage.clear();
    }catch(e){}
    showToast(t("clearLocalDone"),"success");
    setTimeout(()=>location.reload(),400);
  });
}
function clearLegacyStorage(){
  try{
    ["examAIConfig","examGithubToken","examCloudUrl","examArchiveRecords","audioConfirmedUsers"].forEach((key)=>localStorage.removeItem(key));
    Object.keys(localStorage).forEach((key)=>{if(key.indexOf("examLog:")===0||key.indexOf("examGithubUploaded:")===0)localStorage.removeItem(key);});
  }catch(e){}
}
function safeSegment(value,fallback){
  const s=String(value==null?"":value).trim().replace(/[^a-zA-Z0-9._\u4e00-\u9fff-]+/g,"_").replace(/^_+|_+$/g,"");
  return s||fallback||"item";
}
function currentSessionKey(){
  return state.sessionKey||state.remoteUrl||state.appData.settings.examTitle||"exam";
}
function currentUserId(){
  return state.quiz.currentUserInfo?String(state.quiz.currentUserInfo.uid||state.quiz.currentUserInfo.name):"guest";
}
function buildStudentResultData(){
  const user=state.quiz.currentUserInfo;
  const qs=state.quiz.questions;
  const answers=state.quiz.answers;
  const showDetail=state.appData.settings.showAnswer;
  const details=qs.map((q,i)=>{
    const subjective=isSubjectiveType(q.type);
    const answer=answers[i];
    const options=Array.isArray(q.options)?q.options.slice():[];
    const selected=(q.type==="single"||q.type==="multiple")?(Array.isArray(answer)?answer:[answer]):[];
    const base={
      type:q.type,
      title:q.title,
      score:Math.max(0,Number(q.score)||0),
      options:options,
      optionImages:(q.optionImages||[]).slice(),
      optionOrder:Array.isArray(q.optionOrder)?q.optionOrder.slice():[],
      userAnswer:answer,
      userAnswerText:formatAnswer(answer,q.type),
      selectedOptions:selected.filter((n)=>n!==null&&n!==undefined&&Number.isInteger(Number(n))&&options[Number(n)]!=null).map((n)=>options[Number(n)]),
      isCorrect:subjective?null:isAnswerCorrect(answer,q.correct,q.type),
      graded:false,
      gradeScore:null,
      comment:""
    };
    if(subjective)base.subjective=true;
    if(!subjective&&showDetail){base.correct=q.correct;if(q.explanation)base.explanation=q.explanation;}
    return base;
  });
  return {name:user.name,uid:user.uid,verifyCode:user.verifyCode||"",gender:user.gender,subject:state.appData.settings.subject,examTitle:state.appData.settings.examTitle,examSubtitle:state.appData.settings.examSubtitle,score:(state.quiz.lastResult||{}).score,totalScore:(state.quiz.lastResult||{}).totalScore,submittedAt:new Date().toISOString(),details:details};
}
function loadArchiveRecords(){
  return getStoredJson("examArchiveRecords",[]);
}
function saveArchiveRecord(){
  const r=state.quiz.lastResult;
  const user=state.quiz.currentUserInfo;
  if(!r)return null;
  const records=loadArchiveRecords();
  const record={
    id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),
    time:Date.now(),
    name:user?user.name:t("guestName"),
    uid:user?user.uid:"",
    examTitle:state.appData.settings.examTitle||"",
    subject:state.appData.settings.subject||"",
    score:r.score,
    totalScore:r.totalScore,
    correctCount:r.correctCount,
    gradedTotal:r.gradedTotal,
    subjectiveTotal:r.subjectiveTotal,
    timeUp:r.timeUp,
    sessionKey:currentSessionKey(),
    details:state.quiz.questions.map((q,i)=>{
      const answer=state.quiz.answers[i];
      const selected=(q.type==="single"||q.type==="multiple")?(Array.isArray(answer)?answer:[answer]):[];
      return {
        type:q.type,
        title:q.title,
        score:Math.max(0,Number(q.score)||0),
        userAnswer:answer,
        userAnswerText:formatAnswer(answer,q.type),
        isCorrect:isSubjectiveType(q.type)?null:isAnswerCorrect(answer,q.correct,q.type),
        subjective:isSubjectiveType(q.type),
        graded:false,
        gradeScore:null,
        comment:"",
        options:(q.options||[]).slice(),
        optionImages:(q.optionImages||[]).slice(),
        optionOrder:(q.optionOrder||[]).slice(),
        selectedOptions:selected.filter((n)=>n!==null&&n!==undefined&&Number.isInteger(Number(n))&&q.options&&q.options[Number(n)]!=null).map((n)=>q.options[Number(n)])
      };
    })
  };
  records.unshift(record);
  if(records.length>200)records.length=200;
  setStoredJson("examArchiveRecords",records);
  return record;
}
function openArchive(){
  openModal('<h2>'+t("archiveTitle")+'</h2><p class="modal-tip">'+t("archiveDesc")+'</p><div class="form-group"><input id="archiveSearch" placeholder="'+t("archiveSearch")+'"></div><div class="archive-list" id="archiveList"></div><div class="modal-actions"><button class="btn btn-secondary" id="archiveUploadAll"'+(githubConfigured()?"":" disabled")+'>'+t("uploadAllArchives")+'</button><button class="btn btn-danger" id="archiveClear">'+t("archiveClear")+'</button><button class="btn btn-secondary" id="archiveClose">'+t("close")+'</button></div>',false);
  const render=(query)=>{
    const q=String(query||"").trim().toLowerCase();
    const records=loadArchiveRecords().filter((r)=>!q||((r.name||"")+" "+(r.uid||"")+" "+(r.examTitle||"")).toLowerCase().indexOf(q)>=0);
    const list=$("archiveList");
    if(!records.length){list.innerHTML='<div class="empty-state">'+t("archiveEmpty")+'</div>';return;}
    list.innerHTML=records.map((r)=>{
      const rec=normalizeGraderRecord(r,"local");
      const status=rec.graded?"done":(Array.isArray(r.details)&&r.details.length?"pending":"active");
      return '<div class="archive-item" data-id="'+esc(r.id)+'"><div class="archive-main"><b>'+esc(r.name||"")+'</b><span>'+esc(r.uid||"")+'</span><span class="grader-badge '+status+'">'+esc(graderStatusText(status))+'</span></div><div class="archive-meta">'+esc(r.examTitle||"")+' · '+r.score+' / '+r.totalScore+' · '+esc(new Date(r.time).toLocaleString())+'</div></div>';
    }).join("");
    list.querySelectorAll(".archive-item").forEach((el)=>{el.onclick=()=>openArchiveDetail(el.dataset.id);});
  };
  render("");
  $("archiveSearch").oninput=(e)=>render(e.target.value);
  $("archiveClose").onclick=closeModal;
  $("archiveUploadAll").onclick=uploadAllArchivesToGithub;
  $("archiveClear").onclick=()=>confirmDialog(t("archiveClear"),t("archiveClearConfirm"),t("confirm"),t("cancel"),()=>{memoryRemove("examArchiveRecords");render("");});
}
function openArchiveDetail(id){
  const r=loadArchiveRecords().find((x)=>x.id===id);
  if(!r)return;
  const rec=normalizeGraderRecord(r,"local");
  const status=rec.graded?"done":"pending";
  let html='<h2>'+t("archiveDetail")+' <span class="grader-badge '+status+'">'+esc(graderStatusText(status))+'</span></h2><div class="result-summary" style="padding:22px"><div class="result-user">'+esc(r.name||"")+'</div><div class="result-label">'+esc(r.examTitle||"")+'</div><div class="result-score">'+r.score+' / '+r.totalScore+'</div><div class="result-sub">'+t("progressCorrect",r.correctCount,r.gradedTotal||0)+'</div></div><div class="archive-detail-list">';
  (r.details||[]).forEach((d,i)=>{
    html+='<div class="archive-detail-item"><div class="archive-detail-title">'+(i+1)+'. '+esc(d.title||"")+'</div>';
    html+='<div class="result-line '+(d.subjective?"neutral":(d.isCorrect?"correct":"wrong"))+'">'+t("yourAnswer",esc(d.userAnswerText||""))+'</div>';
    if(d.selectedOptions&&d.selectedOptions.length)html+='<div class="result-line neutral">'+t("archiveSelectedOptions",esc(d.selectedOptions.join(" | ")))+'</div>';
    if(d.subjective)html+='<div class="result-line neutral">'+(d.graded?t("graderSubjective")+": "+esc(d.gradeScore==null?"-":d.gradeScore)+" · "+esc(d.comment||""):t("subjectiveNotGraded"))+'</div>';
    html+='</div>';
  });
  html+='</div><div class="modal-actions"><button class="btn btn-primary" id="archiveUpload"'+(githubConfigured()?"":" disabled")+'>'+t("uploadArchive")+'</button><button class="btn btn-secondary" id="archiveBack">'+t("back_btn")+'</button></div>';
  openModal(html,false);
  $("archiveUpload").onclick=()=>uploadArchiveToGithub(rec);
  $("archiveBack").onclick=openArchive;
}
function refreshArchiveUI(){
  const show=state.appData.users.length>0||state.appData.questions.length>0;
  ["btnArchiveUser","actArchive"].forEach((id)=>{const el=$(id);if(el)el.style.display=show?"":"none";});
}
function openCloudModal(){
  if(!state.appData.settings.enableCloud){showToast(t("cloudDisabled"),"warn");return;}
  const last=state.appData.settings.cloudUrl||memoryGet("examCloudUrl")||"";
  openModal('<h2>'+t("cloudTitle")+'</h2><p class="modal-tip">'+t("cloudDesc")+'</p><div class="form-group"><label>'+t("cloudUrl")+'</label><input id="cloudUrlInput" type="url" value="'+esc(last)+'" placeholder="https://example.com/data.js"></div><div class="form-group"><label>'+t("githubToken")+'</label><div class="settings-inline"><input id="cloudToken" type="password" value="'+esc(state.cloudToken||state.appData.settings.githubToken||"")+'" placeholder="'+t("githubTokenOptional")+'"><button type="button" class="btn btn-secondary btn-sm" id="cloudGetToken">'+t("getToken")+'</button></div></div><div class="modal-actions"><button class="btn btn-secondary" id="cloudSample">'+t("cloudSample")+'</button><button class="btn btn-secondary" id="cloudCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="cloudLoad">'+t("cloudLoad")+'</button></div>',false);
  $("cloudCancel").onclick=closeModal;
  $("cloudSample").onclick=()=>{$("cloudUrlInput").value="https://raw.githubusercontent.com/FueySeek/Fuey-Exam-System/main/Test_Paper/Display_Template.js";};
  $("cloudLoad").onclick=()=>{const token=$("cloudToken").value.trim();if(token)state.cloudToken=token;loadCloudExam($("cloudUrlInput").value,token);};
  $("cloudGetToken").onclick=()=>window.open("https://github.com/settings/tokens?type=beta","_blank");
}
function normalizeCloudUrl(url){
  let u=String(url||"").trim();
  if(!u)return "";
  if(!/^(https?:|data:|blob:|file:)/i.test(u)){
    if(/^[./]/.test(u))u=new URL(u,location.href).href;
    else if(u.split("/")[0].indexOf(".")>=0)u="https://"+u;
    else u=new URL(u,location.href).href;
  }
  const blob=u.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/i);
  if(blob)return "https://raw.githubusercontent.com/"+blob[1]+"/"+blob[2]+"/"+blob[3]+"/"+blob[4];
  const raw=u.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/raw\/([^/]+)\/(.+)$/i);
  if(raw)return "https://raw.githubusercontent.com/"+raw[1]+"/"+raw[2]+"/"+raw[3]+"/"+raw[4];
  const plain=u.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(.+)$/i);
  if(plain&&!/^(blob|raw|tree|issues|pull|actions|releases|settings|graphs)\//i.test(plain[3])){
    const parts=plain[3].split("/");
    const branch=(parts[0]==="main"||parts[0]==="master")?parts[0]:"main";
    const file=branch==="main"&&parts[0]!=="main"?plain[3]:parts.slice(1).join("/");
    return "https://raw.githubusercontent.com/"+plain[1]+"/"+plain[2]+"/"+branch+"/"+file;
  }
  return u;
}
function cloudCandidates(url){
  const list=[url];
  const raw=url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/i);
  if(raw){
    list.push("https://cdn.jsdelivr.net/gh/"+raw[1]+"/"+raw[2]+"@"+raw[3]+"/"+raw[4]);
    if(raw[3]==="main")list.push("https://raw.githubusercontent.com/"+raw[1]+"/"+raw[2]+"/master/"+raw[4]);
    if(raw[3]==="master")list.push("https://raw.githubusercontent.com/"+raw[1]+"/"+raw[2]+"/main/"+raw[4]);
  }
  if(/^https?:\/\//i.test(url)){
    list.push("https://api.allorigins.win/raw?url="+encodeURIComponent(url));
    list.push("https://corsproxy.io/?"+encodeURIComponent(url));
  }
  return list;
}
function parseExamText(text){
  const raw=String(text||"").replace(/^\uFEFF/,"").trim();
  if(!raw)return null;
  let data=null;
  try{data=JSON.parse(raw);}catch(e){}
  if(!data){try{const w={};new Function("window",raw)(w);data=w.APP_DATA;}catch(e){}}
  if(!data){try{data=new Function(raw+"\n;return (typeof APP_DATA!=='undefined')?APP_DATA:(typeof window!=='undefined'?window.APP_DATA:null);")();}catch(e){}}
  if(!data)return null;
  if(Array.isArray(data))data={questions:data};
  return data;
}
function githubFileInfo(url){
  const m=String(url||"").match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/i);
  return m?{owner:m[1],repo:m[2],branch:m[3],path:m[4]}:null;
}
async function fetchGithubApiText(info,token){
  const url="https://api.github.com/repos/"+encodeURIComponent(info.owner)+"/"+encodeURIComponent(info.repo)+"/contents/"+info.path.split("/").map(encodeURIComponent).join("/")+"?ref="+encodeURIComponent(info.branch);
  const res=await fetch(url,{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});
  if(!res.ok)throw new Error("HTTP "+res.status);
  const data=await res.json();
  if(data.content)return b64DecodeUnicode(data.content);
  if(data.download_url){const raw=await fetch(data.download_url);if(!raw.ok)throw new Error("HTTP "+raw.status);return raw.text();}
  throw new Error("empty content");
}
async function loadCloudExam(url,tokenOverride){
  const target=normalizeCloudUrl(url);
  if(!target){showToast(t("cloudUrlRequired"),"warn");return;}
  closeModal();
  showToast(t("cloudLoading"),"success");
  const useData=(data,source)=>{
    if(!isValidExamData(data))return false;
    loadData(data);
    state.remoteUrl=source;
    state.sessionKey=source;
    state.appData.settings.cloudUrl=source;
    memorySet("examCloudUrl",source);
    refreshCloudUI();
    showToast(t("cloudLoaded"),"success");
    return true;
  };
  let apiError="";
  const token=tokenOverride||state.cloudToken||state.appData.settings.githubToken||"";
  const githubInfo=githubFileInfo(target);
  if(githubInfo&&token){
    try{
      const text=await fetchGithubApiText(githubInfo,token);
      const data=parseExamText(text);
      if(useData(data,target))return;
      apiError=t("invalidFile");
    }catch(e){apiError=e.message||String(e);}
  }
  let lastError="";
  for(const candidate of cloudCandidates(target)){
    try{
      const res=await fetch(candidate,{cache:"no-store"});
      if(!res.ok){lastError="HTTP "+res.status;continue;}
      if(/\.zip(\?|$)/i.test(candidate)){
        const data=await parseZipPackage(await res.arrayBuffer(),candidate);
        if(useData(data,candidate))return;
        lastError=t("invalidFile");
        continue;
      }
      const text=await res.text();
      const data=parseExamText(text);
      if(useData(data,candidate))return;
      lastError=t("invalidFile");
    }catch(e){lastError=e.message||String(e);}
  }
  const detail=(/404/.test(apiError||lastError))?t("cloudPrivate404"):(apiError||lastError);
  try{delete window.APP_DATA;}catch(e){}
  const script=document.createElement("script");
  let finished=false;
  const finish=()=>{if(finished)return;finished=true;script.remove();};
  script.src=target+(target.indexOf("?")>=0?"&":"?")+"_cloud="+Date.now();
  script.onload=()=>{
    const data=window.APP_DATA;
    finish();
    if(!useData(data,target))showToast(t("cloudLoadFail")+(detail?" · "+detail:""),"warn");
  };
  script.onerror=()=>{
    finish();
    showToast(t("cloudLoadFail")+(detail?" · "+detail:""),"warn");
  };
  document.head.appendChild(script);
}
function refreshCloudUI(){
  const enabled=!!state.appData.settings.enableCloud;
  ["btnCloudImport","btnCloudUser","actCloud"].forEach((id)=>{const el=$(id);if(el)el.style.display=enabled?"":"none";});
}
function githubConfigured(){
  const s=state.appData.settings;
  return !!(s.enableGithub&&s.githubToken&&s.githubOwner&&s.githubRepo);
}
function githubBasePath(){
  return String(state.appData.settings.githubPath||"exam-system").replace(/^\/+|\/+$/g,"");
}
function b64DecodeUnicode(str){
  const bin=atob(String(str||"").replace(/\s/g,""));
  const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function githubHeaders(){
  const s=state.appData.settings;
  return {Authorization:"Bearer "+s.githubToken,Accept:"application/vnd.github+json","Content-Type":"application/json","X-GitHub-Api-Version":"2022-11-28"};
}
function githubApiUrl(path){
  const s=state.appData.settings;
  const clean=String(path||"").replace(/^\/+/,"");
  return "https://api.github.com/repos/"+encodeURIComponent(s.githubOwner)+"/"+encodeURIComponent(s.githubRepo)+"/contents/"+clean.split("/").map(encodeURIComponent).join("/");
}
function b64EncodeUnicode(str){
  const bytes=new TextEncoder().encode(String(str));
  let bin="";
  bytes.forEach((b)=>{bin+=String.fromCharCode(b);});
  return btoa(bin);
}
async function githubPutFile(filePath,content,message){
  const s=state.appData.settings;
  const ref=encodeURIComponent(s.githubBranch||"main");
  let sha="";
  const get=await fetch(githubApiUrl(filePath)+"?ref="+ref,{headers:githubHeaders()});
  if(get.ok){const info=await get.json();sha=info.sha||"";}
  else if(get.status!==404){throw new Error("GitHub "+get.status);}
  const body={message:message||("update "+filePath),content:b64EncodeUnicode(content),branch:s.githubBranch||"main"};
  if(sha)body.sha=sha;
  const put=await fetch(githubApiUrl(filePath),{method:"PUT",headers:githubHeaders(),body:JSON.stringify(body)});
  if(!put.ok){let msg="GitHub "+put.status;try{const info=await put.json();if(info.message)msg+=": "+info.message;}catch(e){}throw new Error(msg);}
  return put.json();
}
async function githubGetText(filePath){
  const ref=encodeURIComponent(state.appData.settings.githubBranch||"main");
  const res=await fetch(githubApiUrl(filePath)+"?ref="+ref,{headers:githubHeaders()});
  if(res.status===404)return null;
  if(!res.ok)throw new Error("GitHub "+res.status);
  const info=await res.json();
  if(info.content)return b64DecodeUnicode(info.content);
  if(info.download_url){const raw=await fetch(info.download_url);if(!raw.ok)throw new Error("GitHub "+raw.status);return raw.text();}
  return "";
}
function graderRecordDone(rec){
  const details=Array.isArray(rec.details)?rec.details:[];
  if(!details.length)return false;
  const subjective=details.filter((d)=>d.subjective||d.type==="short");
  if(!subjective.length)return true;
  return subjective.every((d)=>d.graded===true);
}
function graderRecordStatus(rec){
  if(graderRecordDone(rec))return "done";
  if(rec.key===state.grader.selectedKey)return "active";
  return "pending";
}
function graderStatusText(statusKey){
  return statusKey==="done"?t("completed"):statusKey==="active"?t("inProgress"):t("notCompleted");
}
function graderQuestionPoints(detail,rec){
  const points=Number(detail&&detail.score)||0;
  if(points>0)return points;
  const total=Number(rec&&rec.totalScore)||0;
  const count=(rec&&Array.isArray(rec.details)&&rec.details.length)||1;
  return total>0?total/count:0;
}
function computeGraderTotal(rec){
  let total=0;
  (rec.details||[]).forEach((d)=>{
    if(d.subjective||d.type==="short"){
      total+=Math.max(0,Number(d.gradeScore)||0);
    }else{
      total+=d.isCorrect?graderQuestionPoints(d,rec):0;
    }
  });
  return Math.round(total*100)/100;
}
function normalizeGraderRecord(raw,source){
  const details=(Array.isArray(raw.details)?raw.details:(raw.result&&Array.isArray(raw.result.details)?raw.result.details:[])).map((d)=>Object.assign({},d,{graded:d.graded===true||d.gradeScore!=null,gradeScore:d.gradeScore!=null?Number(d.gradeScore):null,comment:d.comment||""}));
  const time=Number(raw.time)||Date.parse(raw.submittedAt||"")||0;
  const key=source+":"+(raw.id||((raw.uid||"")+"|"+time));
  const record={key:key,id:raw.id||"",name:raw.name||"",uid:raw.uid||"",examTitle:raw.examTitle||"",subject:raw.subject||"",time:time,score:raw.score,totalScore:raw.totalScore,details:details,graded:raw.graded===true,submitted:raw.submitted!==false,source:source,raw:raw};
  record.graded=raw.graded===true||graderRecordDone(record);
  return record;
}
function getGraderSelected(){
  const records=state.grader.records||[];
  return records.find((r)=>r.key===state.grader.selectedKey)||records[0]||null;
}
function ensureGraderWindow(){
  let win=$("graderWindow");
  if(win)return win;
  win=document.createElement("div");
  win.id="graderWindow";
  win.className="grader-window";
  win.innerHTML='<div class="grader-head" id="graderDrag"><div class="grader-title-wrap"><div class="grader-title" id="graderTitle"></div><div class="grader-subtitle" id="graderSubtitle"></div></div><div class="grader-head-actions"><button type="button" class="grader-icon-btn" id="graderMinimize" title="'+esc(t("graderMinimize"))+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg></button><button type="button" class="grader-icon-btn" id="graderClose" title="'+esc(t("graderClose"))+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button></div></div><div class="grader-tabs" id="graderTabs"></div><div class="grader-content" id="graderContent"></div>';
  document.body.appendChild(win);
  $("graderClose").onclick=closeGraderWindow;
  $("graderMinimize").onclick=()=>win.classList.toggle("minimized");
  const head=$("graderDrag");
  let drag=false,sx=0,sy=0,ox=0,oy=0;
  head.addEventListener("pointerdown",(e)=>{
    if(e.target.closest("button"))return;
    const rect=win.getBoundingClientRect();
    drag=true;sx=e.clientX;sy=e.clientY;ox=rect.left;oy=rect.top;
    win.style.right="auto";
    try{head.setPointerCapture(e.pointerId);}catch(err){}
  });
  head.addEventListener("pointermove",(e)=>{
    if(!drag)return;
    const w=win.offsetWidth;
    win.style.left=Math.max(8,Math.min(window.innerWidth-w-8,ox+e.clientX-sx))+"px";
    win.style.top=Math.max(8,Math.min(window.innerHeight-60,oy+e.clientY-sy))+"px";
  });
  head.addEventListener("pointerup",()=>{drag=false;});
  head.addEventListener("pointercancel",()=>{drag=false;});
  return win;
}
function openGraderWindow(){
  const win=ensureGraderWindow();
  win.classList.add("open");
  win.classList.remove("minimized");
  if(win.style.left===""){win.style.top="82px";win.style.right="24px";}
  state.grader.open=true;
  state.grader.tab="students";
  renderGraderWindow();
  loadGraderData();
}
function closeGraderWindow(){
  const win=$("graderWindow");
  if(win)win.classList.remove("open");
  state.grader.open=false;
}
function renderGraderWindow(){
  const win=ensureGraderWindow();
  if(!win)return;
  $("graderTitle").textContent=t("graderTitle");
  $("graderSubtitle").textContent=githubConfigured()?("GitHub · "+(state.appData.settings.githubOwner||"")+"/"+(state.appData.settings.githubRepo||"")):t("archiveDesc");
  const tabs=[["students","graderStudents"],["logs","graderLogs"]];
  $("graderTabs").innerHTML=tabs.map((item)=>'<button type="button" class="grader-tab'+(state.grader.tab===item[0]?" active":"")+'" data-tab="'+item[0]+'">'+t(item[1])+'</button>').join("")+'<button type="button" class="grader-refresh" id="graderRefresh">'+t("graderRefresh")+'</button>';
  $("graderTabs").querySelectorAll("[data-tab]").forEach((btn)=>{
    btn.onclick=()=>{
      state.grader.tab=btn.dataset.tab;
      renderGraderWindow();
      if(state.grader.tab==="logs")loadGraderLogs();
    };
  });
  $("graderRefresh").onclick=()=>{loadGraderData();if(state.grader.tab==="logs")loadGraderLogs();};
  const content=$("graderContent");
  if(state.grader.loading){content.innerHTML='<div class="grader-placeholder">'+t("graderLoading")+'</div>';return;}
  if(state.grader.tab==="logs"){content.innerHTML=renderGraderLogsHtml();return;}
  content.innerHTML=renderGraderStudentsHtml();
  content.querySelectorAll(".grader-student").forEach((btn)=>{
    btn.onclick=()=>{state.grader.selectedKey=btn.dataset.key;renderGraderWindow();};
  });
  const save=$("graderSave");
  if(save)save.onclick=saveGraderGrade;
  const upload=$("graderUploadOne");
  if(upload)upload.onclick=()=>{const rec=getGraderSelected();if(rec)uploadArchiveToGithub(rec);};
  const exportBtn=$("graderExport");
  if(exportBtn)exportBtn.onclick=exportGraderGrades;
}
function renderGraderStudentsHtml(){
  const records=state.grader.records||[];
  let left='<div class="grader-list">';
  if(!records.length){left+='<div class="grader-placeholder">'+t("graderEmpty")+'</div>';}
  records.forEach((rec)=>{
    const status=graderRecordStatus(rec);
    const selected=rec.key===state.grader.selectedKey?" active":"";
    left+='<button type="button" class="grader-student'+selected+'" data-key="'+esc(rec.key)+'"><div class="grader-student-name">'+esc(rec.name||t("unknown"))+'</div><div class="grader-student-meta">'+esc(rec.uid||"")+' · '+esc(rec.examTitle||"")+'</div><span class="grader-badge '+status+'">'+esc(graderStatusText(status))+'</span></button>';
  });
  left+='</div>';
  const rec=getGraderSelected();
  if(!rec)return '<div class="grader-layout">'+left+'<div class="grader-detail"><div class="grader-placeholder">'+t("graderSelect")+'</div></div></div>';
  const status=graderRecordStatus(rec);
  const details=rec.details||[];
  const subjective=details.filter((d)=>d.subjective||d.type==="short");
  const objective=details.filter((d)=>!(d.subjective||d.type==="short"));
  const correctCount=objective.filter((d)=>d.isCorrect).length;
  const gradedCount=subjective.filter((d)=>d.graded).length;
  let right='<div class="grader-detail-head"><div><div class="grader-detail-name">'+esc(rec.name||t("unknown"))+'</div><div class="grader-detail-meta">'+esc(rec.uid||"")+' · '+esc(rec.examTitle||"")+'</div></div><span class="grader-badge '+status+'">'+esc(graderStatusText(status))+'</span></div>';
  right+='<div class="grader-stats"><div class="grader-stat"><span>'+t("graderObjective")+'</span><b>'+correctCount+' / '+objective.length+'</b></div><div class="grader-stat"><span>'+t("graderSubjective")+'</span><b>'+gradedCount+' / '+subjective.length+'</b></div><div class="grader-stat"><span>'+t("graderTotal")+'</span><b>'+(rec.score==null?"-":esc(rec.score))+' / '+(rec.totalScore==null?"-":esc(rec.totalScore))+'</b></div></div>';
  if(rec.submitted===false){
    right+='<div class="grader-placeholder">'+t("graderArchiveMissing")+'</div>';
  }else if(!details.length){
    right+='<div class="grader-placeholder">'+t("graderNoDetails")+'</div>';
  }else{
    right+='<div class="grader-questions">';
    details.forEach((d,idx)=>{
      const sub=d.subjective||d.type==="short";
      const qStatus=sub?(d.graded?"done":"pending"):(d.isCorrect?"done":"wrong");
      const qStatusText=sub?graderStatusText(qStatus):(d.isCorrect?t("correct"):t("incorrect"));
      right+='<div class="grader-question'+(sub?" subjective":"")+'"><div class="grader-q-head"><span class="grader-q-no">'+(idx+1)+'</span><span class="grader-q-type">'+esc(typeLabel(d.type))+'</span><span class="grader-badge '+qStatus+'">'+esc(qStatusText)+'</span></div><div class="grader-q-title">'+esc(d.title||"")+'</div><div class="grader-answer"><span>'+t("yourAnswer",'')+'</span><b>'+esc(d.userAnswerText!=null?d.userAnswerText:formatAnswer(d.userAnswer,d.type))+'</b></div>';
      if(sub){
        const points=Math.round(graderQuestionPoints(d,rec)*100)/100;
        right+='<div class="grader-grade-row"><label>'+t("graderScore")+'</label><input type="number" min="0" max="'+points+'" step="0.5" class="grader-score" id="graderScore_'+idx+'" value="'+(d.gradeScore!=null?esc(d.gradeScore):"")+'" placeholder="0 - '+points+'"><textarea class="grader-comment" id="graderComment_'+idx+'" rows="2" placeholder="'+esc(t("graderComment"))+'">'+esc(d.comment||"")+'</textarea></div>';
      }
      right+='</div>';
    });
    right+='</div>';
  }
  right+='<div class="grader-detail-actions"><button type="button" class="btn btn-primary btn-sm" id="graderSave">'+t("graderSaveGrade")+'</button><button type="button" class="btn btn-secondary btn-sm" id="graderUploadOne"'+(githubConfigured()?"":" disabled")+'>'+t("uploadArchive")+'</button><button type="button" class="btn btn-secondary btn-sm" id="graderExport">'+t("graderExport")+'</button></div>';
  return '<div class="grader-layout">'+left+'<div class="grader-detail">'+right+'</div></div>';
}
function renderGraderLogsHtml(){
  const logs=state.grader.logs||[];
  if(!logs.length)return '<div class="grader-placeholder">'+t("graderLogEmpty")+'</div>';
  return '<div class="grader-logs">'+logs.map((item)=>'<div class="grader-log"><div class="grader-log-head"><b>'+esc(item.name||"")+'</b><span>'+esc(item.time||"")+'</span></div><pre>'+esc(item.text||"")+'</pre></div>').join("")+'</div>';
}
function persistGraderRecord(rec){
  const records=loadArchiveRecords();
  const payload=Object.assign({},rec.raw||{},{id:rec.id||rec.raw&&rec.raw.id||Date.now().toString(36),time:rec.time||Date.now(),name:rec.name,uid:rec.uid,examTitle:rec.examTitle,subject:rec.subject,score:rec.score,totalScore:rec.totalScore,graded:rec.graded,details:rec.details});
  const idx=records.findIndex((item)=>item.id&&payload.id&&item.id===payload.id);
  if(idx>=0)records[idx]=payload;else records.unshift(payload);
  setStoredJson("examArchiveRecords",records);
  rec.id=payload.id;
  rec.raw=payload;
}
function saveGraderGrade(){
  const rec=getGraderSelected();
  if(!rec)return;
  (rec.details||[]).forEach((d,idx)=>{
    if(!(d.subjective||d.type==="short"))return;
    const scoreEl=$("graderScore_"+idx);
    const commentEl=$("graderComment_"+idx);
    const value=scoreEl&&scoreEl.value!==""?Math.max(0,Number(scoreEl.value)):null;
    d.gradeScore=value===null||isNaN(value)?null:value;
    d.graded=d.gradeScore!=null;
    d.comment=commentEl?commentEl.value:"";
  });
  rec.graded=graderRecordDone(rec);
  rec.score=computeGraderTotal(rec);
  persistGraderRecord(rec);
  renderGraderWindow();
  showToast(t("graderGradeSaved"),"success");
}
function exportGraderGrades(){
  const payload=(state.grader.records||[]).map((rec)=>({name:rec.name,uid:rec.uid,examTitle:rec.examTitle,score:rec.score,totalScore:rec.totalScore,graded:rec.graded,details:(rec.details||[]).map((d)=>({title:d.title,type:d.type,userAnswer:d.userAnswer,isCorrect:d.isCorrect,gradeScore:d.gradeScore,comment:d.comment,graded:d.graded}))}));
  downloadBlob(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),"grades.json");
}
async function githubListDir(path){
  const ref=encodeURIComponent(state.appData.settings.githubBranch||"main");
  const res=await fetch(githubApiUrl(path)+"?ref="+ref,{headers:githubHeaders()});
  if(res.status===404)return [];
  if(!res.ok)throw new Error("GitHub "+res.status);
  const items=await res.json();
  return Array.isArray(items)?items:[];
}
async function fetchGithubArchives(){
  const items=await githubListDir(githubBasePath()+"/archives");
  const out=[];
  for(const item of items.slice(0,200)){
    if(item.type!=="file"||!/\.json$/i.test(item.name||""))continue;
    try{
      let text="";
      if(item.download_url){const raw=await fetch(item.download_url);if(raw.ok)text=await raw.text();}
      if(!text&&item.url){const res=await fetch(item.url,{headers:githubHeaders()});if(res.ok){const info=await res.json();text=b64DecodeUnicode(info.content||"");}}
      if(text)out.push(JSON.parse(text));
    }catch(e){}
  }
  if(!out.length){
    const students=await githubListDir(githubBasePath()+"/students");
    for(const item of students.slice(0,200)){
      if(item.type!=="file"||!/\.json$/i.test(item.name||""))continue;
      try{
        let text="";
        if(item.download_url){const raw=await fetch(item.download_url);if(raw.ok)text=await raw.text();}
        if(!text&&item.url){const res=await fetch(item.url,{headers:githubHeaders()});if(res.ok){const info=await res.json();text=b64DecodeUnicode(info.content||"");}}
        if(!text)continue;
        const parsed=JSON.parse(text);
        out.push(Object.assign({},parsed.result||{},{name:parsed.name,uid:parsed.uid,examTitle:parsed.examTitle,score:parsed.score,totalScore:parsed.totalScore,submittedAt:parsed.submittedAt,details:parsed.details||(parsed.result&&parsed.result.details)}));
      }catch(e){}
    }
  }
  return out;
}
async function loadGraderData(){
  state.grader.loading=true;
  renderGraderWindow();
  const records=loadArchiveRecords().map((r)=>normalizeGraderRecord(r,"local"));
  if(githubConfigured()){
    try{
      const remote=await fetchGithubArchives();
      remote.forEach((r)=>{
        const rec=normalizeGraderRecord(r,"remote");
        if(!records.some((item)=>item.key===rec.key||(item.uid&&rec.uid&&item.uid===rec.uid&&item.time===rec.time)))records.push(rec);
      });
      const roster=await loadRoster();
      (roster.students||[]).forEach((student)=>{
        if(student.submitted)return;
        const key="roster:"+String(student.uid||"");
        if(records.some((item)=>item.key===key||item.uid===student.uid))return;
        records.push({key:key,id:"",name:student.name||"",uid:student.uid||"",examTitle:"",subject:"",time:0,score:null,totalScore:null,details:[],graded:false,submitted:false,source:"roster",raw:null});
      });
    }catch(e){showToast(t("graderLoadFail")+": "+(e&&e.message?e.message:""),"warn");}
  }
  records.sort((a,b)=>b.time-a.time);
  state.grader.records=records;
  if(!records.some((r)=>r.key===state.grader.selectedKey))state.grader.selectedKey=records[0]?records[0].key:"";
  state.grader.loading=false;
  renderGraderWindow();
}
async function loadGraderLogs(){
  const logs=[];
  const localText=memoryGet(logStorageKey());
  if(localText)logs.push({name:t("logTitle"),time:"",text:localText});
  if(githubConfigured()){
    try{
      const items=await githubListDir(githubBasePath()+"/logs");
      for(const item of items.slice(0,100)){
        if(item.type!=="file")continue;
        try{
          let text="";
          if(item.download_url){const raw=await fetch(item.download_url);if(raw.ok)text=await raw.text();}
          if(!text&&item.url){const res=await fetch(item.url,{headers:githubHeaders()});if(res.ok){const info=await res.json();text=b64DecodeUnicode(info.content||"");}}
          if(text)logs.push({name:item.name,time:"",text:text});
        }catch(e){}
      }
    }catch(e){}
  }
  state.grader.logs=logs;
  if(state.grader.tab==="logs")renderGraderWindow();
}
async function updateRosterEntry(record,filePath){
  const roster=await loadRoster();
  let entry=roster.students.find((item)=>String(item.uid||"")===String(record.uid||""));
  if(!entry){entry={name:record.name||"",uid:record.uid||"",submitted:false,file:filePath||"",submittedAt:"",score:null,totalScore:null};roster.students.push(entry);}
  entry.name=record.name||entry.name||"";
  entry.submitted=true;
  entry.submittedAt=new Date(record.time||Date.now()).toISOString();
  entry.file=filePath||entry.file||"";
  entry.score=record.score;
  entry.totalScore=record.totalScore;
  entry.graded=record.graded===true;
  roster.updatedAt=new Date().toISOString();
  await githubPutFile(rosterPath(),JSON.stringify(roster,null,2),"update roster");
}
async function uploadArchiveToGithub(rec){
  if(!rec)return;
  if(!githubConfigured()){showToast(t("githubNotConfigured"),"warn");return;}
  try{
    showToast(t("archiveUploading"),"success");
    const baseName=safeSegment(rec.name,"student")+"_"+safeSegment(rec.uid||"","uid")+"_"+(rec.time||Date.now());
    const filePath=githubBasePath()+"/archives/"+baseName+".json";
    const payload=Object.assign({},rec.raw||{},{id:rec.id||Date.now().toString(36),time:rec.time||Date.now(),name:rec.name,uid:rec.uid,examTitle:rec.examTitle,subject:rec.subject,score:rec.score,totalScore:rec.totalScore,graded:rec.graded,details:rec.details,uploadedAt:new Date().toISOString()});
    await githubPutFile(filePath,JSON.stringify(payload,null,2),"upload archive "+baseName);
    await updateRosterEntry(payload,filePath);
    showToast(t("archiveUploaded"),"success");
  }catch(e){showToast(t("archiveUploadFailed")+": "+(e&&e.message?e.message:""),"warn");}
}
async function uploadAllArchivesToGithub(){
  if(!githubConfigured()){showToast(t("githubNotConfigured"),"warn");return;}
  const local=loadArchiveRecords();
  if(!local.length){showToast(t("archiveEmpty"),"warn");return;}
  showToast(t("archiveUploading"),"success");
  let ok=0;
  for(const raw of local){
    const rec=normalizeGraderRecord(raw,"local");
    try{
      const baseName=safeSegment(rec.name,"student")+"_"+safeSegment(rec.uid||"","uid")+"_"+(rec.time||Date.now());
      const filePath=githubBasePath()+"/archives/"+baseName+".json";
      const payload=Object.assign({},raw,{score:rec.score,totalScore:rec.totalScore,graded:rec.graded,details:rec.details,uploadedAt:new Date().toISOString()});
      await githubPutFile(filePath,JSON.stringify(payload,null,2),"upload archive "+baseName);
      await updateRosterEntry(payload,filePath);
      ok++;
    }catch(e){}
  }
  showToast(ok?t("archiveUploaded")+" ("+ok+")":t("archiveUploadFailed"),ok?"success":"warn");
}
function studentFileStem(user){
  const name=safeSegment(user&&user.name||"student","student");
  const uid=String(user&&user.uid||"").replace(/[^A-Za-z0-9]/g,"").slice(0,5)||"00000";
  return name+"_"+uid;
}
function studentArchivePath(user){
  return githubBasePath()+"/students/"+studentFileStem(user)+".json";
}
function rosterPath(){
  return githubBasePath()+"/roster.json";
}
async function loadRoster(){
  const text=await githubGetText(rosterPath());
  let roster={updatedAt:"",students:[]};
  if(text){
    try{
      const parsed=JSON.parse(text);
      if(Array.isArray(parsed))roster.students=parsed;
      else if(parsed&&Array.isArray(parsed.students)){roster=Object.assign({},parsed);roster.students=parsed.students.slice();}
    }catch(e){}
  }
  if(!Array.isArray(roster.students))roster.students=[];
  const map=new Map(roster.students.map((item)=>[String(item.uid||""),item]));
  (state.appData.users||[]).forEach((user)=>{
    const uid=String(user.uid||"");
    if(!map.has(uid))map.set(uid,{name:user.name||"",uid:uid,submitted:false,file:studentArchivePath(user),submittedAt:"",score:null,totalScore:null});
  });
  const current=state.quiz.currentUserInfo;
  if(current&&!map.has(String(current.uid||"")))map.set(String(current.uid||""),{name:current.name||"",uid:String(current.uid||""),submitted:false,file:studentArchivePath(current),submittedAt:"",score:null,totalScore:null});
  roster.students=Array.from(map.values());
  return roster;
}
async function updateRosterAndStudentFile(record){
  if(!githubConfigured())return false;
  const user=state.quiz.currentUserInfo;
  if(!user)return false;
  const result=buildStudentResultData();
  const last=state.quiz.lastResult||{};
  const data=Object.assign({},record||{},{name:user.name||"",uid:user.uid||"",submittedAt:new Date().toISOString(),score:record&&record.score!=null?record.score:last.score,totalScore:record&&record.totalScore!=null?record.totalScore:last.totalScore,result:result});
  if(!data.details)data.details=result.details||[];
  const filePath=studentArchivePath(user);
  await githubPutFile(filePath,JSON.stringify(data,null,2),"student archive "+studentFileStem(user));
  const roster=await loadRoster();
  let entry=roster.students.find((item)=>String(item.uid||"")===String(user.uid||""));
  if(!entry){entry={name:user.name||"",uid:user.uid||"",submitted:false,file:filePath,submittedAt:"",score:null,totalScore:null};roster.students.push(entry);}
  entry.name=user.name||entry.name||"";
  entry.submitted=true;
  entry.submittedAt=new Date().toISOString();
  entry.file=filePath;
  entry.score=data.score;
  entry.totalScore=data.totalScore;
  roster.updatedAt=new Date().toISOString();
  await githubPutFile(rosterPath(),JSON.stringify(roster,null,2),"update roster");
  return true;
}
async function uploadStudentResultToGithub(){
  if(!githubConfigured()){showToast(t("githubNotConfigured"),"warn");return;}
  const user=state.quiz.currentUserInfo;
  if(!user){showToast(t("studentExportFail"),"warn");return;}
  try{
    showToast(t("githubUploading"),"success");
    const data=buildStudentResultData();
    const content="window.STUDENT_RESULT="+JSON.stringify(data,null,2)+";";
    const name=safeSegment(user.name,"student")+"_"+safeSegment(user.uid,"uid")+"_"+Date.now()+".js";
    await githubPutFile(githubBasePath()+"/results/"+name,content,"upload result "+name);
    await updateRosterAndStudentFile(null);
    memorySet("examGithubUploaded:"+currentSessionKey()+":"+user.uid,"1");
    showToast(t("githubUploaded"),"success");
  }catch(e){showToast(t("githubFail")+": "+e.message,"warn");}
}
async function uploadSubmissionToGithub(record){
  if(!githubConfigured())return;
  const user=state.quiz.currentUserInfo;
  if(!user)return;
  const stamp=Date.now();
  const baseName=safeSegment(user.name,"student")+"_"+safeSegment(user.uid,"uid")+"_"+stamp;
  try{
    const data=buildStudentResultData();
    const tasks=[
      githubPutFile(githubBasePath()+"/results/"+baseName+".js","window.STUDENT_RESULT="+JSON.stringify(data,null,2)+";","upload result "+baseName)
    ];
    if(record)tasks.push(githubPutFile(githubBasePath()+"/archives/"+baseName+".json",JSON.stringify(record,null,2),"upload archive "+baseName));
    const log=memoryGet(logStorageKey())||"";
    const logText=log.trim()?log:["考生："+(user.name||""),"UID："+(user.uid||""),"提交时间："+new Date().toLocaleString(),"得分："+state.quiz.lastResult.score+"/"+state.quiz.lastResult.totalScore].join("\n");
    if(logText.trim())tasks.push(githubPutFile(githubBasePath()+"/logs/"+baseName+".txt",logText,"upload log "+baseName));
    let rosterError="";
    try{await updateRosterAndStudentFile(record);}catch(e){rosterError=e.message||String(e);}
    await Promise.all(tasks);
    if(rosterError)throw new Error("花名册: "+rosterError);
    memorySet("examGithubUploaded:"+currentSessionKey()+":"+user.uid,"1");
    memoryRemove("examArchiveRecords");
    memoryRemove(logStorageKey());
    showToast(t("githubUploaded"),"success");
  }catch(e){showToast(t("githubFail")+": "+e.message,"warn");}
}
function hasUploadedExam(uid){
  return memoryGet("examGithubUploaded:"+currentSessionKey()+":"+uid)==="1";
}
function logStorageKey(){
  return "examLog:"+currentSessionKey()+":"+currentUserId();
}
function openLogModal(){
  const key=logStorageKey();
  const text=memoryGet(key)||"";
  const canUpload=githubConfigured();
  openModal('<h2>'+t("logTitle")+'</h2><p class="modal-tip">'+t("logDesc")+'</p><div class="form-group"><textarea id="examLogText" rows="9" placeholder="'+t("logPlaceholder")+'">'+esc(text)+'</textarea></div><div class="modal-actions"><button class="btn btn-secondary" id="logCancel">'+t("close")+'</button>'+(canUpload?'<button class="btn btn-secondary" id="logUpload">'+t("logUpload")+'</button>':'')+'<button class="btn btn-primary" id="logSave">'+t("logSave")+'</button></div>',false);
  $("logCancel").onclick=closeModal;
  $("logSave").onclick=()=>{memorySet(key,$("examLogText").value);showToast(t("logSaved"),"success");};
  if(canUpload)$("logUpload").onclick=async()=>{
    try{
      const user=state.quiz.currentUserInfo;
      const name=safeSegment(user?user.name:"guest","guest")+"_"+safeSegment(currentUserId(),"uid")+"_"+Date.now()+".txt";
      await githubPutFile(githubBasePath()+"/logs/"+name,$("examLogText").value,"upload log "+name);
      memorySet(key,$("examLogText").value);
      showToast(t("logUploaded"),"success");
    }catch(e){showToast(t("githubFail")+": "+e.message,"warn");}
  };
}
const AI_PROVIDERS=[
  {id:"openai",nameEn:"OpenAI",nameZh:"OpenAI",base:"https://api.openai.com/v1",model:"gpt-4o-mini",logo:"O",color:"#10a37f"},
  {id:"deepseek",nameEn:"DeepSeek",nameZh:"DeepSeek",base:"https://api.deepseek.com/v1",model:"deepseek-chat",logo:"D",color:"#4d6bfe"},
  {id:"moonshot",nameEn:"Moonshot / Kimi",nameZh:"Moonshot / Kimi",base:"https://api.moonshot.cn/v1",model:"moonshot-v1-8k",logo:"K",color:"#111827"},
  {id:"qwen",nameEn:"Qwen",nameZh:"通义千问",base:"https://dashscope.aliyuncs.com/compatible-mode/v1",model:"qwen-plus",logo:"Q",color:"#615ced"},
  {id:"zhipu",nameEn:"Zhipu GLM",nameZh:"智谱 GLM",base:"https://open.bigmodel.cn/api/paas/v4",model:"glm-4-flash",logo:"Z",color:"#3859ff"},
  {id:"groq",nameEn:"Groq",nameZh:"Groq",base:"https://api.groq.com/openai/v1",model:"llama-3.3-70b-versatile",logo:"G",color:"#f55036"},
  {id:"openrouter",nameEn:"OpenRouter",nameZh:"OpenRouter",base:"https://openrouter.ai/api/v1",model:"openai/gpt-4o-mini",logo:"R",color:"#111827"},
  {id:"siliconflow",nameEn:"SiliconFlow",nameZh:"硅基流动",base:"https://api.siliconflow.cn/v1",model:"Qwen/Qwen2.5-7B-Instruct",logo:"S",color:"#111827"},
  {id:"ollama",nameEn:"Ollama",nameZh:"Ollama",base:"http://localhost:11434/v1",model:"llama3.1",logo:"L",color:"#111827"},
  {id:"custom",nameEn:"Custom",nameZh:"自定义",base:"",model:"",logo:"+",color:"#6b7280"}
];
function providerName(p){return state.currentLang==="zh"?p.nameZh:p.nameEn;}
function aiProviderById(id){
  return AI_PROVIDERS.find((p)=>p.id===id)||AI_PROVIDERS[0];
}
function providerLogo(p){
  return '<span class="provider-logo" style="--brand:'+p.color+'">'+esc(p.logo)+'</span>';
}
function getAIConfig(){
  return getStoredJson("examAIConfig",{provider:"openai",url:"",key:"",model:"gpt-4o-mini",reasoning:"off"});
}
function aiEndpoint(url){
  let u=String(url||"").trim().replace(/\/+$/,"");
  if(!u)u="https://api.openai.com/v1";
  if(!/\/chat\/completions$/.test(u))u+="/chat/completions";
  return u;
}
function aiBaseUrl(providerId,custom){
  if(providerId==="custom")return String(custom||"").trim();
  return aiProviderById(providerId).base;
}
function openAIModal(){
  const c=getAIConfig();
  const provider=aiProviderById(c.provider);
  const currentBase=c.url||provider.base;
  const currentProvider=c.provider||"openai";
  state.aiPreview=[];
  state.aiRaw="";
  state.aiSelected=new Set();
  state.aiFilter="all";
  state.aiSearch="";
  state.aiSourceText="";
  const providerOptions=AI_PROVIDERS.map((p)=>'<div class="custom-select-option rich-option" data-value="'+p.id+'">'+providerLogo(p)+'<span>'+esc(providerName(p))+'</span></div>').join("");
  const typeOptions=["single","multiple","judge","fill","short"].map((tp)=>'<div class="custom-select-option" data-value="'+tp+'">'+typeLabel(tp)+'</div>').join("");
  const difficultyOptions=[["easy",t("aiEasy")],["medium",t("aiMedium")],["hard",t("aiHard")]].map((item)=>'<div class="custom-select-option" data-value="'+item[0]+'">'+esc(item[1])+'</div>').join("");
  const reasoningOptions=[["off",t("aiOff")],["low",t("aiLow")],["high",t("aiHigh")],["max",t("aiMax")]].map((item)=>'<div class="custom-select-option" data-value="'+item[0]+'">'+esc(item[1])+'</div>').join("");
  const modelOptions='<div class="custom-select-option" data-value="'+esc(c.model||provider.model)+'">'+esc(c.model||provider.model)+'</div><div class="custom-select-option" data-value="__custom__">'+t("aiCustomModel")+'</div>';
  openModal('<h2>'+t("aiTitle")+'</h2><p class="modal-tip">'+t("aiDesc")+'</p><div class="settings-grid"><div class="form-group"><label>'+t("aiProvider")+'</label><div class="custom-select rich-select" id="aiProviderSelect" data-value="'+esc(currentProvider)+'"><button type="button" class="custom-select-btn"><span class="custom-select-label">'+providerLogo(provider)+'<span>'+esc(providerName(provider))+'</span></span></button><div class="custom-select-menu">'+providerOptions+'</div></div></div><div class="form-group"><label>'+t("aiApiKey")+'</label><input id="aiKey" type="password" value="'+esc(c.key)+'"></div></div><div class="form-group" id="aiCustomUrlGroup" style="display:flex"><label>'+t("aiCustomUrl")+'</label><input id="aiCustomUrl" type="url" value="'+esc(currentBase)+'" placeholder="https://api.example.com/v1"'+(currentProvider==="custom"?"":" disabled")+'><div class="form-hint">'+t("aiCustomUrlHint")+'</div></div><div class="settings-grid"><div class="form-group"><label>'+t("aiModel")+'</label><div class="settings-inline"><div class="custom-select" id="aiModelSelect" data-value="'+esc(c.model||provider.model)+'"><button type="button" class="custom-select-btn"><span class="custom-select-label">'+esc(c.model||provider.model)+'</span></button><div class="custom-select-menu">'+modelOptions+'</div></div><button type="button" class="btn btn-secondary" id="aiFetchModels">'+t("aiFetchModels")+'</button></div></div><div class="form-group"><label>'+t("aiReasoning")+'</label><div class="custom-select" id="aiReasoningSelect" data-value="'+esc(c.reasoning||"off")+'"><button type="button" class="custom-select-btn"><span class="custom-select-label">'+t("aiOff")+'</span></button><div class="custom-select-menu">'+reasoningOptions+'</div></div></div></div><div class="settings-grid"><div class="form-group"><label>'+t("aiType")+'</label><div class="custom-select" id="aiTypeSelect" data-value="single"><button type="button" class="custom-select-btn"><span class="custom-select-label">'+t("singleChoice")+'</span></button><div class="custom-select-menu">'+typeOptions+'</div></div></div><div class="form-group"><label>'+t("aiDifficulty")+'</label><div class="custom-select" id="aiDifficultySelect" data-value="medium"><button type="button" class="custom-select-btn"><span class="custom-select-label">'+t("aiMedium")+'</span></button><div class="custom-select-menu">'+difficultyOptions+'</div></div></div><div class="form-group"><label>'+t("aiCount")+'</label><input id="aiCount" type="number" min="1" max="30" value="5"></div></div><div class="form-group"><label>'+t("aiTopic")+'</label><textarea id="aiTopic" rows="3" placeholder="'+t("aiTopicHint")+'"></textarea></div><div class="form-group" id="aiCustomModelGroup" style="display:none"><label>'+t("aiCustomModel")+'</label><input id="aiCustomModel" placeholder="'+t("aiCustomModelHint")+'"></div><label class="file-drop" for="aiFile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg><div><b>'+t("aiChooseFile")+'</b><span>'+t("aiFileHint")+'</span></div></label><input id="aiFile" type="file" accept=".txt,.md,.csv,.json,.html" style="display:none"><div class="form-hint" id="aiFileInfo"></div><div class="checkbox-row"><input type="checkbox" id="aiWebSearch"><span>'+t("aiWebSearch")+'</span></div><div class="checkbox-row"><input type="checkbox" id="aiAutoAdd" checked><span>'+t("aiAutoAdd")+'</span></div><div id="aiPreview" class="ai-preview"></div><div class="modal-actions"><button class="btn btn-secondary" id="aiCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="aiGenerate">'+t("aiGenerate")+'</button></div>',false);
  initCustomSelects();
  setCustomSelect("aiProviderSelect",currentProvider);
  setCustomSelect("aiTypeSelect","single");
  setCustomSelect("aiDifficultySelect","medium");
  setCustomSelect("aiReasoningSelect",c.reasoning||"off");
  const modelEl=$("aiModelSelect");
  modelEl.onSelect=(val)=>{
    $("aiCustomModelGroup").style.display=val==="__custom__"?"flex":"none";
    if(val==="__custom__")setTimeout(()=>{const el=$("aiCustomModel");if(el)el.focus();},50);
  };
  const providerEl=$("aiProviderSelect");
  providerEl.onSelect=(val)=>{
    const p=aiProviderById(val);
    $("aiCustomUrlGroup").style.display="flex";
    $("aiCustomUrl").disabled=val!=="custom";
    if(val!=="custom"){
      setSelectOptions("aiModelSelect",[{value:p.model,label:p.model},{value:"__custom__",label:t("aiCustomModel")}],p.model);
      $("aiCustomUrl").value=p.base;
    }
  };
  $("aiFetchModels").onclick=fetchAIModels;
  $("aiFile").onchange=(e)=>{
    const f=e.target.files[0];
    if(!f)return;
    const reader=new FileReader();
    reader.onload=()=>{
      state.aiSourceText=String(reader.result||"").slice(0,30000);
      $("aiFileInfo").textContent=f.name+" · "+state.aiSourceText.length+" characters";
    };
    reader.readAsText(f);
  };
  $("aiCancel").onclick=closeModal;
  $("aiGenerate").onclick=generateAIQuestions;
  renderAIPreview();
}
async function fetchAIModels(){
  const provider=$("aiProviderSelect").dataset.value;
  const base=aiBaseUrl(provider,$("aiCustomUrl").value);
  const key=$("aiKey").value.trim();
  if(!base||!key){showToast(t("aiNeedConfig"),"warn");return;}
  const btn=$("aiFetchModels");
  btn.disabled=true;
  btn.textContent=t("aiFetching");
  try{
    const res=await fetch(base.replace(/\/+$/,"")+"/models",{headers:{Authorization:"Bearer "+key}});
    if(!res.ok)throw new Error("API "+res.status);
    const data=await res.json();
    const ids=(Array.isArray(data.data)?data.data:[]).map((m)=>m.id||m.name).filter(Boolean);
    if(!ids.length)throw new Error(t("aiFetchFail"));
    setSelectOptions("aiModelSelect",ids.map((id)=>({value:id,label:id})).concat([{value:"__custom__",label:t("aiCustomModel")}]),$("aiModelSelect").dataset.value);
    showToast(t("aiModelsLoaded",ids.length),"success");
  }catch(e){showToast(t("aiFetchFail")+": "+e.message,"warn");}
  btn.disabled=false;
  btn.textContent=t("aiFetchModels");
}
function aiTextFromResponse(data){
  const msg=data&&data.choices&&data.choices[0]&&data.choices[0].message;
  if(!msg){
    if(data&&typeof data.output_text==="string")return data.output_text;
    if(data&&data.choices&&data.choices[0]&&typeof data.choices[0].text==="string")return data.choices[0].text;
    if(data&&Array.isArray(data.output)){
      const out=data.output.map((item)=>{
        if(item&&Array.isArray(item.content))return item.content.map((part)=>part.text||part.content||"").join("");
        return item&&(item.text||item.content)||"";
      }).join("");
      if(out)return out;
    }
    if(data&&Array.isArray(data.content))return data.content.map((part)=>typeof part==="string"?part:(part.text||part.content||"")).join("");
    if(data&&typeof data.response==="string")return data.response;
    return "";
  }
  if(typeof msg.content==="string"&&msg.content)return msg.content;
  if(Array.isArray(msg.content))return msg.content.map((part)=>typeof part==="string"?part:(part.text||part.content||"")).join("");
  if(msg.content&&typeof msg.content==="object")return msg.content.text||msg.content.content||"";
  if(typeof msg.reasoning_content==="string")return msg.reasoning_content;
  return "";
}
function aiExtractJson(text){
  const raw=String(text||"").trim();
  const fence=String.fromCharCode(96,96,96);
  let clean=raw.replace(new RegExp("^"+fence+"(?:json)?\\s*","i"),"").replace(new RegExp(fence+"\\s*$"),"").trim();
  const repair=(value)=>String(value).replace(/[“”]/g,'"').replace(/,\s*([}\]])/g,"$1");
  try{return JSON.parse(clean);}catch(e){}
  try{return JSON.parse(repair(clean));}catch(e){}
  const firstObj=clean.indexOf("{");
  const firstArr=clean.indexOf("[");
  const from=firstObj<0?firstArr:(firstArr<0?firstObj:Math.min(firstObj,firstArr));
  if(from<0)return null;
  const to=Math.max(clean.lastIndexOf("}"),clean.lastIndexOf("]"));
  if(to<=from)return null;
  const sliced=clean.slice(from,to+1);
  try{return JSON.parse(sliced);}catch(e){}
  try{return JSON.parse(repair(sliced));}catch(e){return null;}
}
function aiQuestionList(parsed){
  if(Array.isArray(parsed))return parsed;
  if(!parsed||typeof parsed!=="object")return [];
  for(const key of ["questions","items","data","result","results","exam"]){
    const value=parsed[key];
    if(Array.isArray(value))return value;
    if(value&&typeof value==="object"){
      const values=Object.values(value);
      if(values.some((v)=>v&&typeof v==="object"&&(v.title||v.question||v.stem)))return values;
      const nested=aiQuestionList(value);
      if(nested.length)return nested;
    }
  }
  if(parsed.question||parsed.title||parsed.stem)return [parsed];
  return [];
}
function normalizeAIQuestion(item){
  if(!item||typeof item!=="object")return null;
  let title=String(item.title||item.question||item.stem||item.text||item.content||"").trim();
  if(!title)return null;
  let type=String(item.type||item.questionType||item.question_type||"single").toLowerCase();
  const typeMap={single:"single",choice:"single","选择":"single","选择题":"single","单项选择":"single","单选题":"single",multiple:"multiple","多选":"multiple","多项选择":"multiple","多选题":"multiple",judge:"judge","判断":"judge","判断题":"judge","truefalse":"judge",tf:"judge",fill:"fill","填空":"fill","填空题":"fill",short:"short","问答":"short","简答":"short","自答":"short","作文":"short","阅读":"short",reading:"short",essay:"short"};
  type=typeMap[type]||type;
  if(["single","multiple","judge","fill","short"].indexOf(type)<0)type="single";
  let options=item.options||item.choices||[];
  if(!Array.isArray(options)&&options&&typeof options==="object")options=Object.values(options);
  options=options.map((opt)=>opt&&typeof opt==="object"?String(opt.text||opt.label||opt.content||opt.value||""):String(opt)).filter((opt)=>opt!=="");
  let correct=item.correct!==undefined?item.correct:(item.answer!==undefined?item.answer:(item.correctAnswer!==undefined?item.correctAnswer:(item.correct_answer!==undefined?item.correct_answer:(item.correctOption!==undefined?item.correctOption:(item.correct_option!==undefined?item.correct_option:item.answerKey)))));
  if(correct&&typeof correct==="object"&&!Array.isArray(correct))correct=correct.answer!==undefined?correct.answer:(correct.index!==undefined?correct.index:(correct.value!==undefined?correct.value:correct.text));
  if(type==="single"&&Array.isArray(correct))correct=correct[0];
  const letterToIndex=(val)=>{
    if(typeof val==="string"){
      const t=val.trim();
      const letter=t.match(/^([A-Za-z])(?:[.、,:：)）\]\s]|$)/);
      if(letter)return letter[1].toUpperCase().charCodeAt(0)-65;
      const cn=t.match(/(?:选项|答案|answer|correct)\s*[:：]?\s*([A-Za-z])/i);
      if(cn)return cn[1].toUpperCase().charCodeAt(0)-65;
      const clean=(x)=>String(x).replace(/^[A-Za-z][.、,:：)）\]\s]*/,"").trim();
      const idx=options.findIndex((opt)=>opt===t||clean(opt)===clean(t));
      if(idx>=0)return idx;
    }
    return Number(val);
  };
  if(type==="short")correct=null;
  if(type==="judge"){
    if(typeof correct==="boolean")correct=correct?0:1;
    else if(typeof correct==="string"){const c=correct.trim().toLowerCase();correct=(["true","t","yes","y","a","正确","对","是"].indexOf(c)>=0)?0:1;}
    else correct=Number(correct)===0?0:1;
  }
  if(type==="fill"){
    if(Array.isArray(correct))correct=correct.map((x)=>String(x&&typeof x==="object"?(x.answer||x.text||x.value||""):x));
    else correct=correct==null?[""]:[String(correct)];
    if(!correct.length)correct=[""];
    title=normalizeFillTitle(title);
  }
  if(type==="multiple"){
    if(typeof correct==="string")correct=correct.split(/[,\s，、/|]+/).filter(Boolean);
    if(!Array.isArray(correct))correct=[correct];
    correct=correct.map(letterToIndex).filter((n)=>!isNaN(n)&&n>=0&&n<options.length);
    if(!correct.length)return null;
  }
  if(type==="single"){
    correct=letterToIndex(correct);
    if(isNaN(correct)||correct<0||correct>=options.length)return null;
  }
  if((type==="single"||type==="multiple")&&options.length<2)return null;
  const explanation=item.explanation||item.analysis||item.reason||"";
  return normalizeQuestion({type:type,title:title,options:options,correct:correct,explanation:String(explanation)});
}
function commitAIQuestions(items){
  if(!items||!items.length){showToast(t("aiNoneSelected"),"warn");return;}
  state.appData.questions=state.appData.questions.concat(items);
  state.qFilter="all";
  state.aiPreview=[];
  state.aiSelected=new Set();
  state.aiRaw="";
  markDirty();
  updateStats();
  closeModal();
  renderQuestionEditorModal();
  showToast(t("aiAdded"),"success");
}
function renderAIPreview(){
  const box=$("aiPreview");
  if(!box)return;
  if(!state.aiPreview||!state.aiPreview.length){
    if(state.aiRaw){
      box.innerHTML='<div class="ai-raw-title">'+t("aiRawTitle")+'</div><pre class="ai-raw">'+esc(state.aiRaw)+'</pre><button class="btn btn-secondary" id="aiCopyRaw">'+t("aiCopyRaw")+'</button>';
      $("aiCopyRaw").onclick=()=>copyText(state.aiRaw);
    }else box.innerHTML="";
    return;
  }
  const filtered=state.aiPreview.map((q,i)=>({q:q,i:i})).filter((item)=>{
    if(state.aiFilter!=="all"&&item.q.type!==state.aiFilter)return false;
    if(state.aiSearch&&((item.q.title||"")+" "+(item.q.options||[]).join(" ")).toLowerCase().indexOf(state.aiSearch.toLowerCase())<0)return false;
    return true;
  });
  const chips=["all","single","multiple","judge","fill","short"].map((tp)=>'<button class="chip'+(state.aiFilter===tp?" active":"")+'" data-ai-filter="'+tp+'">'+esc(tp==="all"?t("filterAll"):typeLabel(tp))+'</button>').join("");
  box.innerHTML='<div class="ai-preview-toolbar"><div class="search"><input id="aiFilterSearch" placeholder="'+t("searchPlaceholder")+'" value="'+esc(state.aiSearch)+'"></div><div class="filters" id="aiFilters">'+chips+'</div></div><div class="ai-preview-actions"><button class="btn btn-secondary btn-sm" id="aiSelectAll">'+t("aiSelectAll")+'</button><button class="btn btn-secondary btn-sm" id="aiSelectNone">'+t("aiSelectNone")+'</button><span class="form-hint">'+t("aiSelectedCount",state.aiSelected.size)+'</span></div><div class="ai-preview-list">'+filtered.map((item)=>'<label class="ai-preview-item"><input type="checkbox" data-ai-check="'+item.i+'"'+(state.aiSelected.has(item.i)?" checked":"")+'><span><b>'+esc(typeLabel(item.q.type))+'</b> '+esc(item.q.title)+'</span></label>').join("")+'</div><div class="ai-preview-footer"><button class="btn btn-primary" id="aiAdd">'+t("aiAddQuestions",state.aiSelected.size)+'</button></div>';
  $("aiFilterSearch").oninput=(e)=>{
    state.aiSearch=e.target.value;
    renderAIPreview();
    const el=$("aiFilterSearch");
    if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}
  };
  box.querySelectorAll("[data-ai-filter]").forEach((btn)=>btn.onclick=()=>{state.aiFilter=btn.dataset.aiFilter;renderAIPreview();});
  box.querySelectorAll("[data-ai-check]").forEach((cb)=>cb.onchange=()=>{const i=Number(cb.dataset.aiCheck);if(cb.checked)state.aiSelected.add(i);else state.aiSelected.delete(i);renderAIPreview();});
  $("aiSelectAll").onclick=()=>{filtered.forEach((item)=>state.aiSelected.add(item.i));renderAIPreview();};
  $("aiSelectNone").onclick=()=>{filtered.forEach((item)=>state.aiSelected.delete(item.i));renderAIPreview();};
  $("aiAdd").onclick=()=>{
    const items=state.aiPreview.filter((q,i)=>state.aiSelected.has(i));
    commitAIQuestions(items);
  };
}
async function readAIStream(res,onDelta){
  const reader=res.body.getReader();
  const decoder=new TextDecoder();
  let buffer="";
  const handle=(line)=>{
    const text=line.trim();
    if(!text||text.indexOf("data:")!==0)return;
    const payload=text.slice(5).trim();
    if(!payload||payload==="[DONE]")return;
    try{
      const data=JSON.parse(payload);
      const choice=data.choices&&data.choices[0];
      const delta=choice&&(choice.delta||choice.message);
      let part="";
      let isReasoning=false;
      if(delta){
        if(typeof delta.content==="string")part=delta.content;
        else if(Array.isArray(delta.content))part=delta.content.map((item)=>typeof item==="string"?item:(item.text||item.content||"")).join("");
        else if(delta.content&&typeof delta.content==="object")part=delta.content.text||delta.content.content||"";
        if(!part&&typeof delta.reasoning_content==="string"){part=delta.reasoning_content;isReasoning=true;}
      }
      if(!part&&choice&&typeof choice.text==="string")part=choice.text;
      if(part)onDelta(part,isReasoning);
    }catch(e){}
  };
  while(true){
    const chunk=await reader.read();
    if(chunk.done)break;
    buffer+=decoder.decode(chunk.value,{stream:true});
    const lines=buffer.split(/\r?\n/);
    buffer=lines.pop()||"";
    lines.forEach(handle);
  }
  buffer+=decoder.decode();
  if(buffer)handle(buffer);
}
async function generateAIQuestions(){
  const provider=$("aiProviderSelect").dataset.value;
  const base=aiBaseUrl(provider,$("aiCustomUrl").value);
  const key=$("aiKey").value.trim();
  const model=$("aiModelSelect").dataset.value==="__custom__"?$("aiCustomModel").value.trim():$("aiModelSelect").dataset.value;
  const reasoning=$("aiReasoningSelect").dataset.value;
  const web=$("aiWebSearch").checked;
  const topic=$("aiTopic").value.trim();
  const count=Math.max(1,Math.min(30,toNum($("aiCount").value,5)));
  const type=$("aiTypeSelect").dataset.value;
  const difficulty=$("aiDifficultySelect").dataset.value;
  if(!base||!key){showToast(t("aiNeedConfig"),"warn");return;}
  if(!model){showToast(t("aiNeedConfig"),"warn");return;}
  if(!topic&&!state.aiSourceText){showToast(t("aiTopicRequired"),"warn");return;}
  memorySet("examAIConfig",JSON.stringify({provider:provider,url:$("aiCustomUrl").value.trim(),key:key,model:model,reasoning:reasoning}));
  const btn=$("aiGenerate");
  btn.disabled=true;
  btn.textContent=t("aiGenerating");
  let prompt="请生成 "+count+" 道"+typeLabel(type)+"练习题，难度为"+difficulty+"。";
  if(topic)prompt+="主题："+topic+"。";
  if(state.aiSourceText)prompt+="请严格参考以下素材：\n"+state.aiSourceText;
  if(web)prompt+="请优先使用联网搜索获取最新资料并核对事实。\n";
  prompt+='只返回 JSON，格式为 {"questions":[{...}]}。每道题包含 type、title、options、correct、explanation。type 为 single 时 correct 为正确选项下标数字；multiple 时 correct 为下标数组；judge 时 correct 为 0 或 1；fill 时 title 用 _____ 标出填空位置，correct 为按空顺序排列的答案数组；short 时 correct 为 null 且 options 为空数组。不要输出 Markdown。';
  const body={model:model,messages:[{role:"system",content:"You generate exam questions and output only JSON."},{role:"user",content:prompt}],temperature:0.7,stream:true};
  if(reasoning&&reasoning!=="off")body.reasoning_effort=reasoning==="max"?"high":reasoning;
  if(web)body.web_search_options={search_context_size:"medium"};
  try{
    const res=await fetch(aiEndpoint(base),{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},body:JSON.stringify(body)});
    if(!res.ok){let msg="API "+res.status;try{const j=await res.json();if(j.error&&j.error.message)msg+=": "+j.error.message;}catch(e){}throw new Error(msg);}
    let content="";
    let reasoningText="";
    const contentType=res.headers.get("content-type")||"";
    if(res.body&&contentType.indexOf("text/event-stream")>=0){
      const box=$("aiPreview");
      if(box){box.innerHTML='<div class="ai-live-title">'+t("aiWriting")+'</div><pre class="ai-raw" id="aiLive"></pre>';box.scrollIntoView({behavior:"smooth",block:"nearest"});}
      await readAIStream(res,(part,isReasoning)=>{
        if(isReasoning)reasoningText+=part;
        else content+=part;
        const live=$("aiLive");
        if(live){live.textContent+=part;live.scrollTop=live.scrollHeight;}
      });
      if(!content)content=reasoningText;
    }else{
      const data=await res.json();
      content=aiTextFromResponse(data);
    }
    if(!content)throw new Error(t("aiNoContent"));
    state.aiRaw=content;
    const parsed=aiExtractJson(content);
    const list=aiQuestionList(parsed);
    state.aiPreview=list.map(normalizeAIQuestion).filter(Boolean);
    if(!state.aiPreview.length){renderAIPreview();const box=$("aiPreview");if(box)box.scrollIntoView({behavior:"smooth",block:"nearest"});showToast(t("aiNoQuestions"),"warn");return;}
    state.aiSelected=new Set(state.aiPreview.map((_,i)=>i));
    state.aiFilter="all";
    state.aiSearch="";
    state.aiRaw="";
    if($("aiAutoAdd")&&$("aiAutoAdd").checked){commitAIQuestions(state.aiPreview);return;}
    renderAIPreview();
    const resultBox=$("aiPreview");
    if(resultBox)resultBox.scrollIntoView({behavior:"smooth",block:"nearest"});
    showToast(t("aiGenerated",state.aiPreview.length),"success");
  }catch(e){showToast(t("aiGenerateFail")+": "+e.message,"warn");}
  btn.disabled=false;
  btn.textContent=t("aiGenerate");
}
function logoutExam(){
  if(state.fullscreen.loggingOut)return;
  state.fullscreen.loggingOut=true;
  state.fullscreen.logoutOnExit=false;
  stopFullscreenWatch();
  closeModal();
  state.fullscreen.entered=false;
  state.quiz.active=false;
  restartFlow();
  state.currentUser="user";
  updateRoleUI();
  applyLang();
  state.fullscreen.loggingOut=false;
}
function bindFullscreenEvents(){
  const handler=()=>{
    if(state.fullscreen.active&&isFullscreen()){
      if(state.fullscreen.interval)clearInterval(state.fullscreen.interval);
      state.fullscreen.interval=null;
      state.fullscreen.active=false;
      state.fullscreen.entered=true;
      startFullscreenWatch();
      $("fullscreenOverlay").classList.remove("open");
      if(state.fullscreen.onSuccess){const cb=state.fullscreen.onSuccess;state.fullscreen.onSuccess=null;cb();}
    }else if(!isFullscreen()&&state.fullscreen.logoutOnExit){
      showToast(t("fullscreenExitLogout"),"warn");
      logoutExam();
    }
  };
  document.addEventListener("fullscreenchange",handler);
  document.addEventListener("webkitfullscreenchange",handler);
  document.addEventListener("mozfullscreenchange",handler);
  document.addEventListener("MSFullscreenChange",handler);
}
function blockCheatKeys(){
  document.addEventListener("keydown",(e)=>{
    const k=e.key||"";
    if(k==="F12"){e.preventDefault();e.stopPropagation();return false;}
    if((e.ctrlKey||e.metaKey)&&e.shiftKey&&/^[ijc]$/i.test(k)){e.preventDefault();e.stopPropagation();return false;}
    if((e.ctrlKey||e.metaKey)&&/^u$/i.test(k)){e.preventDefault();e.stopPropagation();return false;}
  },true);
  document.addEventListener("contextmenu",(e)=>{e.preventDefault();return false;},true);
  document.addEventListener("dragstart",(e)=>{e.preventDefault();return false;},true);
  document.addEventListener("selectstart",(e)=>{const tag=(e.target&&e.target.tagName)||"";if(tag!=="INPUT"&&tag!=="TEXTAREA")e.preventDefault();},true);
}
blockCheatKeys();
function bindEvents(){
  bindFullscreenEvents();
  $("importBtnLabel").onclick=openImportChoice;
  $("adminImportBar").onclick=openImportChoice;
  $("settingsBtn").onclick=(e)=>{e.stopPropagation();$("dropdown").classList.toggle("open");};
  document.addEventListener("click",(e)=>{const dd=$("dropdown");const btn=$("settingsBtn");if(!dd.contains(e.target)&&!btn.contains(e.target))dd.classList.remove("open");});
  $("userCard").onclick=()=>{
    $("dropdown").classList.remove("open");
    if(state.quiz.active){showToast(t("cannotSwitchDuringExam"),"warn");return;}
    if(state.currentUser==="admin"){
      confirmDialog(t("switchUserConfirm"),t("switchUserConfirmMsg"),t("switchUserOk"),t("switchUserCancel"),()=>{
        state.currentUser="user";updateRoleUI();applyLang();
      });
    }else{
      state.currentUser="user";updateRoleUI();applyLang();
    }
  };
  $("adminCard").onclick=()=>{
    $("dropdown").classList.remove("open");
    if(state.quiz.active){showToast(t("cannotSwitchDuringExam"),"warn");return;}
    if(state.currentUser==="admin")return;
    passwordPrompt(()=>{state.currentUser="admin";updateRoleUI();applyLang();});
  };
  $("fileInput").onchange=(e)=>{const f=e.target.files[0];if(f){if(/\.zip$/i.test(f.name||""))importZipFile(f);else importDataFromFile(f);}e.target.value="";};
  $("btnNewData").onclick=()=>createNewData();
  $("btnClearData").onclick=()=>{$("dropdown").classList.remove("open");clearAllData();};
  $("btnAdminImport").onclick=()=>{
    $("dropdown").classList.remove("open");
    if(state.quiz.active){showToast(t("cannotClearInExam"),"warn");return;}
    if(state.dirty){
      confirmDialog(t("unsavedConfirmTitle"),t("unsavedConfirmDesc"),t("unsavedOk"),t("unsavedCancel"),()=>{openImportChoice();});
    }else{
      openImportChoice();
    }
  };
  $("btnReImport").onclick=()=>{
    if(state.quiz.active){showToast(t("cannotClearInExam"),"warn");return;}
    if(state.dirty){
      confirmDialog(t("unsavedConfirmTitle"),t("unsavedConfirmDesc"),t("unsavedOk"),t("unsavedCancel"),()=>{openImportChoice();});
    }else{
      openImportChoice();
    }
  };
  $("actQuestions").onclick=()=>openQuestionEditor();
  $("actUsers").onclick=()=>openUserEditor();
  $("actSettings").onclick=()=>openAdminSettings();
  $("actExport").onclick=()=>openExportModal();
  $("btnStartQuiz").onclick=()=>{
    const win=checkExamTimeWindow();
    if(!win.ok&&win.reason==="ended"){showExpiredExamModal();return;}
    openLoginModal((user)=>startQuiz(user));
  };
  $("btnGuestQuiz").onclick=()=>{
    if(!state.appData.settings.allowGuest){showToast(t("disabledByAdmin"),"warn");return;}
    const guest={name:t("guestName"),gender:"other",uid:"GUEST-"+Date.now(),verifyCode:""};
    startQuiz(guest);
  };
  $("prevBtn").onclick=()=>{
    if(state.quiz.pendingAdvance){clearTimeout(state.quiz.pendingAdvance);state.quiz.pendingAdvance=null;}
    if(state.quiz.currentIndex>0){state.quiz.currentIndex--;updateQuizUI();}
  };
  $("nextBtn").onclick=()=>{
    if(state.quiz.pendingAdvance){clearTimeout(state.quiz.pendingAdvance);state.quiz.pendingAdvance=null;}
    if(state.quiz.currentIndex<state.quiz.questions.length-1){state.quiz.currentIndex++;updateQuizUI();}
  };
  $("btnSubmit").onclick=()=>submitQuiz(false);
  $("btnQList").onclick=openQuestionPicker;
  $("btnExitQuiz").onclick=()=>{confirmDialog(t("exitQuiz"),t("exitQuizConfirm"),t("confirm"),t("cancel"),restartFlow);};
  $("btnCancelWaiting").onclick=()=>{hideWaitingOverlay();restartFlow();};
  $("btnEnterFullscreen").onclick=()=>{
    const el=document.documentElement;
    const req=el.requestFullscreen||el.webkitRequestFullscreen||el.mozRequestFullScreen||el.msRequestFullscreen;
    if(req){req.call(el).catch(()=>{});}
  };
  $("btnCancelFullscreen").onclick=()=>{cancelFullscreenFlow();restartFlow();};
  $("modalOverlay").onclick=(e)=>{if(e.target===$("modalOverlay")&&state.modalClosable)closeModal();};
  $("confirmOverlay").onclick=(e)=>{if(e.target===$("confirmOverlay"))$("confirmOverlay").classList.remove("open");};
  document.addEventListener("contextmenu",(e)=>{e.preventDefault();warnThrottled(t("warningRightClick"));});
  document.addEventListener("keydown",(e)=>{
    const tag=(e.target.tagName||"").toLowerCase();
    const inField=tag==="input"||tag==="textarea"||tag==="select";
    const k=e.key.toUpperCase();
    if(e.key==="F12"){e.preventDefault();warnThrottled(t("warningDevtools"));return;}
    if(e.ctrlKey&&e.shiftKey&&(k==="I"||k==="J"||k==="C")){e.preventDefault();warnThrottled(t("warningDevtools"));return;}
    if(e.ctrlKey&&k==="U"){e.preventDefault();warnThrottled(t("warningSource"));return;}
    if(state.quiz.active&&!inField&&k.length===1&&k>="A"&&k<="Z"){
      const card=document.querySelector(".card.active");
      if(card){
        const opt=card.querySelector('.option[data-opt="'+(k.charCodeAt(0)-65)+'"]');
        if(opt){e.preventDefault();opt.click();}
      }
    }
  });
  window.addEventListener("beforeunload",(e)=>{
    if(state.dirty||state.quiz.active){e.preventDefault();e.returnValue="";}
  });
  $("btnArchiveUser").onclick=openArchive;
  $("actArchive").onclick=openArchive;
  $("actAI").onclick=openAIModal;
  $("actCloud").onclick=openCloudModal;
  $("actGrade").onclick=()=>openGraderWindow();
  $("btnCloudImport").onclick=openCloudModal;
  $("btnCloudUser").onclick=openCloudModal;
  $("btnLog").onclick=openLogModal;
}

clearLegacyStorage();
state.quiz.audioConfirmedUsers=loadAudioConfirmedUsers();
applyTheme();
applyLang();
bindEvents();
initCustomSelects();

const ZIP_CRC_TABLE=(()=>{const table=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);table[n]=c>>>0;}return table;})();
function zipCrc32(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++)c=ZIP_CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function bytesToBase64(bytes){let bin="";const step=0x8000;for(let i=0;i<bytes.length;i+=step){bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+step));}return btoa(bin);}
function base64ToBytes(text){const bin=atob(text);const out=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out;}
function mimeFromName(name){const ext=String(name||"").split(".").pop().toLowerCase();const map={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",bmp:"image/bmp",mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",m4a:"audio/mp4",aac:"audio/aac",flac:"audio/flac",mp4:"video/mp4",webm:"video/webm",ogv:"video/ogg",mov:"video/quicktime",m4v:"video/mp4"};return map[ext]||"application/octet-stream";}
function extFromMime(mime){const map={"image/png":"png","image/jpeg":"jpg","image/gif":"gif","image/webp":"webp","image/svg+xml":"svg","image/bmp":"bmp","audio/mpeg":"mp3","audio/wav":"wav","audio/ogg":"ogg","audio/mp4":"m4a","audio/aac":"aac","audio/flac":"flac","video/mp4":"mp4","video/webm":"webm","video/ogg":"ogv","video/quicktime":"mov"};return map[String(mime||"").toLowerCase()]||"bin";}
function dataUrlParts(url){const m=/^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(String(url||""));if(!m)return null;return {mime:m[1]||"application/octet-stream",base64:!!m[2],body:m[3]};}
const mediaBlobCache=new Map();
function mediaSrc(value){
  const raw=String(value||"");
  if(!/^data:/i.test(raw))return raw;
  if(mediaBlobCache.has(raw))return mediaBlobCache.get(raw);
  try{
    const parts=dataUrlParts(raw);
    const bytes=dataUrlBytes(raw);
    const url=URL.createObjectURL(new Blob([bytes],{type:(parts&&parts.mime)||"application/octet-stream"}));
    mediaBlobCache.set(raw,url);
    return url;
  }catch(err){return raw;}
}
function dataUrlBytes(url){const parts=dataUrlParts(url);if(!parts)return null;if(parts.base64)return base64ToBytes(parts.body);return new TextEncoder().encode(decodeURIComponent(parts.body));}
async function sha256Hex(bytes){if(window.crypto&&crypto.subtle){const digest=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(digest)).map((b)=>b.toString(16).padStart(2,"0")).join("");}return zipCrc32(bytes).toString(16).padStart(8,"0")+bytes.length.toString(16);}
async function unzipEntries(buffer){
  const u8=new Uint8Array(buffer);
  const dv=new DataView(buffer);
  let eocd=-1;
  for(let i=u8.length-22;i>=0&&i>=u8.length-65558;i--){
    if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}
  }
  if(eocd<0)throw new Error("ZIP");
  const count=dv.getUint16(eocd+10,true);
  let offset=dv.getUint32(eocd+16,true);
  const out=[];
  for(let n=0;n<count;n++){
    if(dv.getUint32(offset,true)!==0x02014b50)break;
    const method=dv.getUint16(offset+10,true);
    const csize=dv.getUint32(offset+20,true);
    const nameLen=dv.getUint16(offset+28,true);
    const extraLen=dv.getUint16(offset+30,true);
    const commentLen=dv.getUint16(offset+32,true);
    const local=dv.getUint32(offset+42,true);
    const name=new TextDecoder("utf-8").decode(u8.subarray(offset+46,offset+46+nameLen));
    const lnameLen=dv.getUint16(local+26,true);
    const lextraLen=dv.getUint16(local+28,true);
    const start=local+30+lnameLen+lextraLen;
    const raw=u8.slice(start,start+csize);
    let data=raw;
    if(method===8){
      if(typeof DecompressionStream==="undefined")throw new Error("DecompressionStream");
      const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      data=new Uint8Array(await new Response(stream).arrayBuffer());
    }else if(method!==0){
      throw new Error("compression");
    }
    out.push({name:name,data:data});
    offset+=46+nameLen+extraLen+commentLen;
  }
  return out;
}
function zipBuild(entries){
  const enc=new TextEncoder();
  const locals=[];
  const centrals=[];
  let offset=0;
  entries.forEach((entry)=>{
    const name=enc.encode(entry.name);
    const data=entry.data instanceof Uint8Array?entry.data:new Uint8Array(entry.data);
    const crc=zipCrc32(data);
    const lh=new Uint8Array(30+name.length);
    const lv=new DataView(lh.buffer);
    lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0x0800,true);lv.setUint16(8,0,true);lv.setUint16(10,0,true);lv.setUint16(12,0,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,name.length,true);lv.setUint16(28,0,true);
    lh.set(name,30);
    locals.push(lh,data);
    const ch=new Uint8Array(46+name.length);
    const cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(10,0,true);cv.setUint16(12,0,true);cv.setUint16(14,0,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,name.length,true);cv.setUint16(30,0,true);cv.setUint16(32,0,true);cv.setUint16(34,0,true);cv.setUint16(36,0,true);cv.setUint32(38,0,true);cv.setUint32(42,offset,true);
    ch.set(name,46);
    centrals.push(ch);
    offset+=lh.length+data.length;
  });
  const centralSize=centrals.reduce((sum,c)=>sum+c.length,0);
  const eocd=new Uint8Array(22);
  const ev=new DataView(eocd.buffer);
  ev.setUint32(0,0x06054b50,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);ev.setUint32(12,centralSize,true);ev.setUint32(16,offset,true);
  return new Blob(locals.concat(centrals,[eocd]),{type:"application/zip"});
}
async function parseZipPackage(buffer,source,password){
  let entries=await unzipEntries(buffer);
  if(entries.length===1&&/\.zip$/i.test(entries[0].name)){const inner=entries[0].data;entries=await unzipEntries(inner.buffer.slice(inner.byteOffset,inner.byteOffset+inner.byteLength));}
  const manifestEntry=entries.find((entry)=>entry.name==="manifest.json");
  let manifest=null;
  if(manifestEntry){try{manifest=JSON.parse(new TextDecoder().decode(manifestEntry.data));}catch(err){}}
  if(manifest&&manifest.encrypted){
    if(!password)throw Object.assign(new Error("password"),{needsPassword:true});
    const key=await deriveAesKey(password);
    const plain=[];
    try{
      for(const entry of entries){
        if(entry.name==="manifest.json")continue;
        plain.push({name:entry.name,data:await decryptBytes(key,entry.data)});
      }
    }catch(err){throw Object.assign(new Error("password"),{wrongPassword:true});}
    const idx=plain.find((entry)=>entry.name==="index.json");
    if(idx){
      const mapping=JSON.parse(new TextDecoder().decode(idx.data));
      plain.forEach((entry)=>{if(mapping[entry.name])entry.name=mapping[entry.name];});
      entries=plain.filter((entry)=>entry.name!=="index.json");
    }else entries=plain;
  }
  const decoder=new TextDecoder("utf-8");
  const map=new Map();
  entries.forEach((entry)=>map.set(entry.name.replace(/^\.?\//,""),entry.data));
  const readJson=(name)=>{const data=map.get(name);if(!data)return null;try{return JSON.parse(decoder.decode(data));}catch(err){return null;}};
  const dataJson=readJson("data.json")||{};
  const customize=readJson("customize.json")||{};
  const problem=readJson("problem.json");
  const users=readJson("users.json")||dataJson.users||[];
  const media=new Map();
  entries.forEach((entry)=>{
    if(!/^files\//i.test(entry.name))return;
    const base=entry.name.replace(/^.*\//,"").toLowerCase();
    media.set(base,entry.data);
    media.set(base.replace(/\.[^.]+$/,""),entry.data);
  });
  const resolve=(ref)=>{
    if(!ref)return "";
    const value=String(ref).trim();
    if(!value)return "";
    if(/^(https?:|data:|blob:)/i.test(value))return value;
    const base=value.replace(/^.*\//,"").toLowerCase();
    const bytes=media.get(base)||media.get(base.replace(/\.[^.]+$/,""));
    if(!bytes)return value;
    return "data:"+mimeFromName(base)+";base64,"+bytesToBase64(bytes);
  };
  const rawQuestions=Array.isArray(problem)?problem:(problem&&Array.isArray(problem.questions)?problem.questions:[]);
  const questions=rawQuestions.map((q)=>{
    if(!q||typeof q!=="object")return q;
    const copy=Object.assign({},q);
    copy.image=resolve(q.image);
    copy.audio=resolve(q.audio);
    copy.video=resolve(q.video);
    if(Array.isArray(q.optionImages))copy.optionImages=q.optionImages.map(resolve);
    if(Array.isArray(q.optionAudios))copy.optionAudios=q.optionAudios.map(resolve);
    return copy;
  });
  const settings=Object.assign({},(customize&&customize.settings)?customize.settings:customize,dataJson.settings||{});
  return {admin:dataJson.admin||customize.admin||{name:"Administrator",password:"password"},settings:settings,questions:questions,users:users};
}
function promptZipPassword(callback){
  openModal('<h2>'+t("importPasswordTitle")+'</h2><p class="modal-tip">'+t("importPasswordHint")+'</p><div class="form-group"><input id="zipPwd" type="password" placeholder="FES-XXXXXXXX"></div><div class="modal-actions"><button class="btn btn-secondary" id="zipPwdCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="zipPwdOk">'+t("confirm")+'</button></div>',false);
  $("zipPwd").value=state.exportPassword||"";
  $("zipPwdOk").onclick=()=>{const value=$("zipPwd").value;closeModal();callback(value);};
  $("zipPwdCancel").onclick=()=>closeModal();
  setTimeout(()=>{const el=$("zipPwd");if(el)el.focus();},50);
}
async function importZipFile(file,password){
  if(!file)return;
  try{
    const data=await parseZipPackage(await file.arrayBuffer(),file.name,password);
    if(!isValidExamData(data)){showToast(t("importFail"),"warn");return;}
    loadData(data);
    state.remoteUrl="";
    state.sessionKey="zip:"+(file.name||"package");
    showToast(t("importSuccess"),"success");
  }catch(err){
    if(err&&err.needsPassword){promptZipPassword((value)=>importZipFile(file,value));return;}
    if(err&&err.wrongPassword){showToast(t("passwordWrong"),"warn");promptZipPassword((value)=>importZipFile(file,value));return;}
    showToast(t("importFail")+" "+(err&&err.message?err.message:""),"warn");
  }
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(()=>URL.revokeObjectURL(url),1500);}
function isLocalMedia(value){return /^data:/i.test(String(value||""));}
function hasLocalMedia(){
  return state.appData.questions.some((q)=>isLocalMedia(q.image)||isLocalMedia(q.audio)||isLocalMedia(q.video)||(q.optionImages||[]).some(isLocalMedia)||(q.optionAudios||[]).some(isLocalMedia)||(q.optionVideos||[]).some(isLocalMedia));
}
async function deriveAesKey(password){
  const enc=new TextEncoder();
  const base=await crypto.subtle.importKey("raw",enc.encode(String(password||"")),{name:"PBKDF2"},false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt:enc.encode("Fuey-Exam-System"),iterations:120000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function encryptBytes(key,bytes){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,bytes);
  const out=new Uint8Array(4+12+cipher.byteLength);
  out.set([70,69,83,49],0);
  out.set(iv,4);
  out.set(new Uint8Array(cipher),16);
  return out;
}
async function decryptBytes(key,bytes){
  if(!bytes||bytes.length<17||bytes[0]!==70||bytes[1]!==69||bytes[2]!==83||bytes[3]!==49)return bytes;
  const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes.slice(4,16)},key,bytes.slice(16));
  return new Uint8Array(plain);
}
async function packagePassword(){
  const seed=[state.appData.admin.name||"",state.appData.admin.password||"",state.appData.settings.subject||"",state.appData.settings.examTitle||""].join("|");
  if(!(window.crypto&&crypto.subtle))return "FES-"+zipCrc32(new TextEncoder().encode(seed)).toString(16).toUpperCase().padStart(8,"0").repeat(8);
  const hash=await sha256Hex(new TextEncoder().encode(seed));
  return "FES-"+hash.toUpperCase();
}
async function openExportModal(){
  const local=hasLocalMedia();
  const modeHtml='<div class="radio-row"><label class="radio-option"><input type="radio" name="exportMode" value="zip" checked><span>'+t("exportModeZip")+'</span></label><label class="radio-option"'+ (local?' style="opacity:.5"':'') +'><input type="radio" name="exportMode" value="data"'+ (local?' disabled':'') +'><span>'+t("exportModeData")+'</span></label></div>';
  const encryptHtml='<label class="checkbox-row" id="exportEncryptRow"><input type="checkbox" id="exportEncrypt"><span>'+t("exportEncrypt")+'</span></label><div class="form-hint">'+t("exportPasswordHint")+'</div>';
  openModal('<h2>'+t("exportModeTitle")+'</h2>'+modeHtml+encryptHtml+(local?'<p class="form-hint">'+t("exportLocalMediaHint")+'</p>':'')+'<div class="modal-actions"><button class="btn btn-secondary" id="exportCancel">'+t("cancel")+'</button><button class="btn btn-primary" id="exportDo">'+t("confirm")+'</button></div>',false);
  const syncEncrypt=()=>{
    const checked=document.querySelector('input[name="exportMode"]:checked');
    const zip=!checked||checked.value==="zip";
    $("exportEncryptRow").style.display=zip?"flex":"none";
  };
  document.querySelectorAll('input[name="exportMode"]').forEach((el)=>{el.onchange=syncEncrypt;});
  syncEncrypt();
  $("exportCancel").onclick=closeModal;
  $("exportDo").onclick=async()=>{
    const checked=document.querySelector('input[name="exportMode"]:checked');
    const mode=local?"zip":(checked?checked.value:"zip");
    const encrypt=mode==="zip"&&$("exportEncrypt").checked;
    closeModal();
    if(mode==="data")exportData();
    else exportPackage(encrypt,encrypt?await packagePassword():"");
  };
}
async function exportPackage(encrypt,password){
  try{
    const files=[];
    const listing=[];
    const used=new Set();
    const pack=async(ref,folder)=>{
      const value=String(ref||"").trim();
      if(!/^data:/i.test(value))return value;
      const bytes=dataUrlBytes(value);
      if(!bytes)return value;
      const parts=dataUrlParts(value);
      const mime=parts&&parts.mime?parts.mime:"application/octet-stream";
      const hash=await sha256Hex(bytes);
      const path=folder+"/"+hash+"."+extFromMime(mime);
      if(!used.has(path)){
        used.add(path);
        files.push({name:"files/"+path,data:bytes});
        listing.push({path:"files/"+path,sha256:hash,mime:mime,size:bytes.length});
      }
      return path;
    };
    const questions=[];
    for(const q of state.appData.questions){
      const copy=Object.assign({},q);
      delete copy._id;
      copy.image=await pack(q.image,"images");
      copy.audio=await pack(q.audio,"audios");
      copy.video=await pack(q.video,"videos");
      copy.optionImages=[];
      if(Array.isArray(q.optionImages)){for(const item of q.optionImages)copy.optionImages.push(await pack(item,"images"));}
      copy.optionAudios=[];
      if(Array.isArray(q.optionAudios)){for(const item of q.optionAudios)copy.optionAudios.push(await pack(item,"audios"));}
      copy.optionVideos=[];
      if(Array.isArray(q.optionVideos)){for(const item of q.optionVideos)copy.optionVideos.push(await pack(item,"videos"));}
      questions.push(copy);
    }
    const enc=new TextEncoder();
    let entries=files.slice();
    entries.push({name:"data.json",data:enc.encode(JSON.stringify({admin:state.appData.admin,files:listing},null,2))});
    entries.push({name:"customize.json",data:enc.encode(JSON.stringify(state.appData.settings,null,2))});
    entries.push({name:"problem.json",data:enc.encode(JSON.stringify(questions,null,2))});
    entries.push({name:"users.json",data:enc.encode(JSON.stringify(state.appData.users.map(({_id,...rest})=>rest),null,2))});
    entries.push({name:"tokens.json",data:enc.encode(JSON.stringify({githubToken:state.appData.settings.githubToken||""},null,2))});
    let encrypted=false;
    if(encrypt&&window.crypto&&crypto.subtle){
      const key=await deriveAesKey(password||await packagePassword());
      const mapping={};
      const renamed=[];
      for(const entry of entries){
        const encName="f/"+await sha256Hex(new TextEncoder().encode((password||"")+"|"+entry.name))+".bin";
        mapping[encName]=entry.name;
        renamed.push({name:encName,data:entry.data});
      }
      renamed.push({name:"index.json",data:enc.encode(JSON.stringify(mapping))});
      const sealed=[];
      for(const entry of renamed){sealed.push({name:entry.name,data:await encryptBytes(key,entry.data)});}
      entries=sealed;
      encrypted=true;
    }
    entries.push({name:"manifest.json",data:enc.encode(JSON.stringify({version:2,encrypted:encrypted,createdAt:new Date().toISOString()},null,2))});
    const stamp=new Date().toISOString().replace(/[-:]/g,"").slice(0,15);
    const subject=String(state.appData.settings.subject||"").replace(/[\\/:*?"<>|]/g,"").trim();
    let packageBlob=zipBuild(entries);
    if(encrypted){const innerBytes=new Uint8Array(await packageBlob.arrayBuffer());packageBlob=zipBuild([{name:"package.zip",data:innerBytes}]);}
    downloadBlob(packageBlob,"Fuey-Exam-System-"+stamp+(subject?"-"+subject:"")+".zip");
    markClean();
    showToast(t("exportSuccess"),"success");
  }catch(err){showToast(t("exportFail")+" "+(err&&err.message?err.message:""),"warn");}
}

