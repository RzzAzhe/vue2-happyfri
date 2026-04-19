const ADD_ITEMNUM = 'ADD_ITEMNUM'
const REMBER_ANSWER = 'REMBER_ANSWER'
const REMBER_TIME = 'REMBER_TIME'
const INITIALIZE_DATA = 'INITIALIZE_DATA'
const SET_USER_ACCOUNT = 'SET_USER_ACCOUNT'
const SAVE_HISTORY = 'SAVE_HISTORY'
export default {
	//点击进入下一题
	[ADD_ITEMNUM](state, num) {
		state.itemNum += num;
	},
	//记录答案
	[REMBER_ANSWER](state, id) {
		state.answerid.push(id);
	},
	/*
	记录做题时间
	 */
	[REMBER_TIME](state) {
		state.timer = setInterval(() => {
			state.allTime++;
		}, 1000)
	},
	/*
	初始化信息，
	 */
	[INITIALIZE_DATA](state) {
		state.itemNum = 1;
		state.allTime = 0;
		state.answerid = [];
	},
	// 设置用户账号
	[SET_USER_ACCOUNT](state, account) {
		state.userAccount = account;
		try {
			localStorage.setItem('quiz_user_account', account);
		} catch (e) {
			console.error('保存用户账号失败:', e);
		}
	},
	// 保存答题历史
	[SAVE_HISTORY](state, historyItem) {
		const history = {
			date: new Date().getTime(),
			score: historyItem.score,
			allTime: state.allTime,
			answerid: [...state.answerid],
			totalQuestions: state.itemDetail.length
		};
		state.historyList.unshift(history);
		// 只保留最近20条记录
		if (state.historyList.length > 20) {
			state.historyList.pop();
		}
		try {
			localStorage.setItem('quiz_history_list', JSON.stringify(state.historyList));
		} catch (e) {
			console.error('保存答题历史失败:', e);
		}
	}
}